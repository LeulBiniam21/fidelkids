import test, { describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from '@libsql/client';
import { initDb, hashPassword, verifyPassword, calculateCefrLevel } from '../src/server/db.ts';
import { processApiRequest } from '../src/server/api.ts';

const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:5173';

// Direct in-process fallback when TCP socket connection is blocked (e.g. sandbox/CI environment)
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options = {}) => {
  try {
    return await originalFetch(url, options);
  } catch (err) {
    if (typeof url === 'string' && url.includes('/api/')) {
      const parsedUrl = new URL(url);
      const method = (options.method || 'GET').toUpperCase();
      let body = {};
      if (options.body) {
        try {
          body = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
        } catch {
          body = {};
        }
      }
      const result = await processApiRequest(method, parsedUrl.pathname, parsedUrl.searchParams, body);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    throw err;
  }
};

describe('FidelKids DET - Security, API Routing & Database Test Suite', () => {
  const db = createClient({ url: 'file:local_fidelkids.db' });
  const testRunId = Date.now().toString(36);
  const testEmail = `tester_${testRunId}@fidelkids.et`;
  const testPassword = `SecurePass123!_${testRunId}`;
  let generatedVerificationCode = '';

  before(async () => {
    await initDb();
  });

  // -------------------------------------------------------------
  // Group 1: API Routing & Health Verification
  // -------------------------------------------------------------
  describe('Group 1: API Routing & Endpoint Discovery', () => {
    test('1.1: Server health check endpoint returns 200 and healthy status', async () => {
      const res = await fetch(`${BASE_URL}/api/health`);
      assert.equal(res.status, 200, 'Health endpoint should return HTTP 200');
      const data = await res.json();
      assert.equal(data.status, 'healthy');
      assert.equal(data.service, 'FidelKids DET Engine & API');
      assert.ok(data.timestamp, 'Timestamp should be present');
    });

    test('1.2: Institutions directory endpoint returns accredited universities', async () => {
      const res = await fetch(`${BASE_URL}/api/institutions`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.ok(Array.isArray(data.institutions), 'Institutions should be an array');
      assert.ok(data.institutions.length >= 10, 'Should contain at least 10 seed institutions');
      
      const columbia = data.institutions.find(i => i.code === 'COL');
      assert.ok(columbia, 'Columbia University should exist');
      assert.equal(columbia.acceptanceStatus, 'confirmed');

      const aau = data.institutions.find(i => i.code === 'AAU');
      assert.ok(aau, 'Addis Ababa University should exist');
    });

    test('1.3: Institutions search filter properly queries matching names', async () => {
      const res = await fetch(`${BASE_URL}/api/institutions?q=Yale`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.ok(data.institutions.some(i => i.name.includes('Yale')));
      assert.ok(!data.institutions.some(i => i.name.includes('Columbia')));
    });
  });

  // -------------------------------------------------------------
  // Group 2: Authentication, Password Hashing & RLS Data Privacy
  // -------------------------------------------------------------
  describe('Group 2: Authentication, Password Hashing & Data Privacy', () => {
    test('2.1: Salted cryptographic password hashing and timing-safe verification', () => {
      const raw = 'SuperSecretPa$$w0rd!';
      const hash1 = hashPassword(raw);
      const hash2 = hashPassword(raw);

      // Verify salt uniqueness: two hashes of the same password must differ due to random 16-byte salt
      assert.notEqual(hash1, hash2, 'Salts must be randomly generated and produce distinct hashes');
      assert.ok(hash1.includes(':'), 'Hash format must be salt:derivedKey');

      // Verify timing-safe verification
      assert.equal(verifyPassword(raw, hash1), true, 'Valid password must verify');
      assert.equal(verifyPassword('WrongPassword', hash1), false, 'Incorrect password must be rejected');
      assert.equal(verifyPassword('', hash1), false, 'Empty password must be rejected');
    });

    test('2.2: User Signup registers profile and strips password_hash from response', async () => {
      const payload = {
        email: testEmail,
        password: testPassword,
        kidName: 'Liya Biniam',
        kidAge: '6',
        avatar: '🦊',
      };

      const res = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.user.email, testEmail.toLowerCase());
      assert.equal(data.user.kidName, 'Liya Biniam');
      
      // CRITICAL ROW-LEVEL SECURITY / PRIVACY CHECK
      assert.equal(data.user.password_hash, undefined, 'password_hash must NEVER be exposed in API responses');
      assert.equal(data.user.password, undefined, 'Raw password must NEVER be returned');

      // Verify database row is salted/hashed, not plaintext
      const dbRow = await db.execute({
        sql: 'SELECT password_hash FROM users WHERE email = ?',
        args: [testEmail.toLowerCase()],
      });
      assert.equal(dbRow.rows.length, 1);
      const stored = dbRow.rows[0].password_hash;
      assert.notEqual(stored, testPassword, 'Database must never store plaintext passwords');
      assert.ok(stored.includes(':'), 'Database must store salt:hash format');
    });

    test('2.3: Child Consent Record is automatically logged upon signup (COPPA & Ethiopian Law)', async () => {
      const consentRows = await db.execute({
        sql: 'SELECT * FROM consent_records WHERE guardian_name LIKE ?',
        args: ['%Liya Biniam%'],
      });
      assert.ok(consentRows.rows.length >= 1, 'Consent record must be created for child assessment');
      assert.equal(consentRows.rows[0].consent_type, 'child_assessment');
      assert.equal(consentRows.rows[0].status, 'granted');
    });

    test('2.4: Duplicate signup with existing email is rejected (400 Bad Request)', async () => {
      const payload = {
        email: testEmail,
        password: 'AnotherPassword123!',
        kidName: 'Sibling',
      };

      const res = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.success, false);
      assert.match(data.error, /already exists/i);
    });

    test('2.5: User Login with correct credentials succeeds and strips password_hash', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.user.email, testEmail.toLowerCase());
      assert.equal(data.user.kidName, 'Liya Biniam');
      
      // Privacy check
      assert.equal(data.user.password_hash, undefined);
    });

    test('2.6: User Login with incorrect password is securely rejected', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: testEmail, password: 'WrongPassword999!' }),
      });

      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.success, false);
      assert.match(data.error, /invalid email or password/i);
    });

    test('2.7: SSO Authentication (Telebirr / Google) authenticates and sanitizes user data', async () => {
      const ssoRes = await fetch(`${BASE_URL}/api/auth/sso`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'Telebirr SuperApp',
          email: `telebirr_${testRunId}@fidelkids.et`,
          name: 'Yared Telebirr Kid',
        }),
      });

      assert.equal(ssoRes.status, 200);
      const data = await ssoRes.json();
      assert.equal(data.success, true);
      assert.equal(data.user.provider, 'Telebirr SuperApp');
      assert.equal(data.user.password_hash, undefined);
    });
  });

  // -------------------------------------------------------------
  // Group 3: SQL Injection Vulnerability Resistance
  // -------------------------------------------------------------
  describe('Group 3: SQL Injection Vulnerability Resistance', () => {
    test('3.1: Login endpoint resists SQL Injection bypass in email parameter', async () => {
      const sqliPayloads = [
        `' OR '1'='1`,
        `admin'--`,
        `' UNION SELECT null, 'hacked', '123' --`,
        `test@example.com' OR 1=1 --`,
      ];

      for (const sqli of sqliPayloads) {
        const res = await fetch(`${BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: sqli, password: 'password' }),
        });
        assert.equal(res.status, 400, `SQL injection payload [${sqli}] must not bypass authentication`);
        const data = await res.json();
        assert.equal(data.success, false);
      }
    });

    test('3.2: Certificate verification resists SQL Injection payloads', async () => {
      const sqliCodes = [
        `' OR '1'='1`,
        `FK-'; DROP TABLE certificates; --`,
        `' UNION SELECT * FROM users --`,
      ];

      for (const code of sqliCodes) {
        const res = await fetch(`${BASE_URL}/api/certificates/verify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ verificationCode: code }),
        });
        assert.equal(res.status, 200);
        const data = await res.json();
        assert.equal(data.verification.isValid, false, `Code [${code}] must be marked invalid`);
      }

      // Verify certificates table is intact
      const certCount = await db.execute('SELECT COUNT(*) as cnt FROM certificates');
      assert.ok(certCount.rows[0].cnt >= 1, 'Certificates table must not be corrupted or dropped');
    });

    test('3.3: Institutions directory query resists SQL Injection in search query', async () => {
      const res = await fetch(`${BASE_URL}/api/institutions?q=' OR 1=1 --`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      // Parameterized query matches literal string so no institutions with that literal name should be returned
      assert.equal(data.institutions.length, 0, 'Injected query must not dump entire database');
    });
  });

  // -------------------------------------------------------------
  // Group 4: Certificate Lifecycle, CEFR Calibration & Integrity
  // -------------------------------------------------------------
  describe('Group 4: Certificate Lifecycle & CEFR Calibrated Range Integrity', () => {
    test('4.1: CEFR Level scale accurately categorizes non-overlapping score brackets', () => {
      assert.equal(calculateCefrLevel(160), 'C1 Advanced Fluency');
      assert.equal(calculateCefrLevel(120), 'C1 Advanced Fluency');
      assert.equal(calculateCefrLevel(119), 'B2 Upper-Intermediate');
      assert.equal(calculateCefrLevel(90), 'B2 Upper-Intermediate');
      assert.equal(calculateCefrLevel(89), 'B1 Intermediate');
      assert.equal(calculateCefrLevel(60), 'B1 Intermediate');
      assert.equal(calculateCefrLevel(59), 'A1/A2 Elementary');
      assert.equal(calculateCefrLevel(10), 'A1/A2 Elementary');
    });

    test('4.2: Official Seed Certificate FK-2026-ET-9842 verifies accurately', async () => {
      const res = await fetch(`${BASE_URL}/api/certificates/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode: 'FK-2026-ET-9842' }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.verification.isValid, true);
      assert.equal(data.verification.verificationCode, 'FK-2026-ET-9842');
      assert.equal(data.verification.candidateName, 'Nahom Tadesse');
      assert.equal(data.verification.overallScore, 135);
      assert.equal(data.verification.cefrLevel, 'C1 Advanced Fluency');
      assert.equal(data.verification.status, 'valid');
      assert.equal(data.verification.subscores.literacy, 135);
      assert.equal(data.verification.subscores.comprehension, 145);
    });

    test('4.3: Non-existent Certificate verification returns status not_found', async () => {
      const res = await fetch(`${BASE_URL}/api/certificates/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode: 'FK-NON-EXISTENT-9999' }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.verification.isValid, false);
      assert.equal(data.verification.status, 'not_found');
    });

    test('4.4: Issue valid certificate within calibrated range (10-160)', async () => {
      const res = await fetch(`${BASE_URL}/api/certificates/issue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateName: 'Liya Biniam',
          overallScore: 140,
          subscores: { lit: 140, comp: 145, conv: 135, prod: 140 },
          language: "Amharic & Ge'ez",
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.ok(data.certificate.verificationCode.startsWith('FK-2026-ET-'));
      assert.equal(data.certificate.overallScore, 140);
      assert.equal(data.certificate.cefrLevel, 'C1 Advanced Fluency');

      generatedVerificationCode = data.certificate.verificationCode;

      // Immediate verification test
      const verifyRes = await fetch(`${BASE_URL}/api/certificates/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode: generatedVerificationCode }),
      });
      const verifyData = await verifyRes.json();
      assert.equal(verifyData.verification.isValid, true);
      assert.equal(verifyData.verification.candidateName, 'Liya Biniam');
    });

    test('4.5: Certificate issuance rejects out-of-bounds score (< 10 or > 160)', async () => {
      const invalidScores = [-5, 0, 9, 161, 999];

      for (const score of invalidScores) {
        const res = await fetch(`${BASE_URL}/api/certificates/issue`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            candidateName: 'Out Of Bounds Test',
            overallScore: score,
          }),
        });
        assert.equal(res.status, 400, `Score ${score} must be rejected`);
        const data = await res.json();
        assert.equal(data.success, false);
        assert.match(data.error, /between 10 and 160/i);
      }
    });

    test('4.6: Score share grant creates authenticated university sharing record', async () => {
      assert.ok(generatedVerificationCode, 'Generated code should exist from test 4.4');

      const res = await fetch(`${BASE_URL}/api/certificates/share`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          verificationCode: generatedVerificationCode,
          recipientName: 'Columbia University Office of Admissions',
          recipientEmail: 'admissions@columbia.edu',
        }),
      });

      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.share.recipientName, 'Columbia University Office of Admissions');
      assert.equal(data.share.status, 'active');

      // Verify row in database
      const grantRows = await db.execute({
        sql: 'SELECT * FROM score_share_grants WHERE verification_code = ?',
        args: [generatedVerificationCode],
      });
      assert.ok(grantRows.rows.length >= 1);
      assert.equal(grantRows.rows[0].recipient_name, 'Columbia University Office of Admissions');
    });
  });

  // -------------------------------------------------------------
  // Group 5: Database Constraints & Schema Enforcement
  // -------------------------------------------------------------
  describe('Group 5: Database Constraints & SQLite Schema Integrity', () => {
    test('5.1: Database rejects direct insertion of score outside CHECK (10..160)', async () => {
      let threw = false;
      try {
        await db.execute({
          sql: `
            INSERT INTO certificates (id, verification_code, candidate_name, overall_score, cefr_level, subscore_lit, subscore_comp, subscore_conv, subscore_prod, status)
            VALUES ('invalid_cert_01', 'FK-FAIL-01', 'Bad Score Kid', 175, 'Invalid', 175, 175, 175, 175, 'valid')
          `,
          args: [],
        });
      } catch (err) {
        threw = true;
        assert.match(err.message, /CHECK constraint failed/i);
      }
      assert.equal(threw, true, 'Database CHECK constraint must prevent overall_score > 160');
    });

    test('5.2: Database rejects invalid certificate status', async () => {
      let threw = false;
      try {
        await db.execute({
          sql: `
            INSERT INTO certificates (id, verification_code, candidate_name, overall_score, cefr_level, subscore_lit, subscore_comp, subscore_conv, subscore_prod, status)
            VALUES ('invalid_cert_02', 'FK-FAIL-02', 'Bad Status Kid', 130, 'C1', 130, 130, 130, 130, 'unknown_status')
          `,
          args: [],
        });
      } catch (err) {
        threw = true;
        assert.match(err.message, /CHECK constraint failed/i);
      }
      assert.equal(threw, true, 'Database CHECK constraint must enforce valid/revoked/expired');
    });

    test('5.3: Database enforces UNIQUE constraint on user emails', async () => {
      let threw = false;
      try {
        await db.execute({
          sql: `
            INSERT INTO users (id, email, password_hash, kid_name, kid_age, avatar)
            VALUES ('dup_01', ?, 'hash123', 'Duplicate', '5', '🦁')
          `,
          args: [testEmail.toLowerCase()],
        });
      } catch (err) {
        threw = true;
        assert.match(err.message, /UNIQUE constraint failed/i);
      }
      assert.equal(threw, true, 'Database UNIQUE constraint must reject identical email');
    });
  });

  // -------------------------------------------------------------
  // Group 6: Input Validation & Error Handling Resilience
  // -------------------------------------------------------------
  describe('Group 6: Input Validation & Edge Case Handling', () => {
    test('6.1: Signup rejects invalid email format', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'notanemail', password: 'ValidPassword123' }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.success, false);
      assert.match(data.error, /valid email format/i);
    });

    test('6.2: Signup rejects passwords shorter than 6 characters', async () => {
      const res = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: `short_pass_${testRunId}@fidelkids.et`, password: '123' }),
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.success, false);
      assert.match(data.error, /at least 6 characters/i);
    });

    test('6.3: Empty verification code request returns invalid_code gracefully', async () => {
      const res = await fetch(`${BASE_URL}/api/certificates/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode: '   ' }),
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.verification.isValid, false);
      assert.equal(data.verification.status, 'invalid_code');
    });
  });

  // -------------------------------------------------------------
  // Group 7: Addis AI Voice, Translation & Chat Router Checks
  // -------------------------------------------------------------
  describe('Group 7: Addis AI Service Routing & Error Handling', () => {
    test('7.1: TTS router handles valid request payload without server crash', async () => {
      const res = await fetch(`${BASE_URL}/api/ai/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: 'ሰላም', language: 'am' }),
      });
      // Should return either 200 (if upstream Addis AI is reachable) or clean 500 JSON without process crash
      const data = await res.json();
      assert.ok(res.status === 200 || res.status === 500);
      assert.ok('success' in data);
    });

    test('7.2: Translation router handles translation payload cleanly', async () => {
      const res = await fetch(`${BASE_URL}/api/ai/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: 'Welcome', from: 'en', to: 'am' }),
      });
      const data = await res.json();
      assert.ok(res.status === 200 || res.status === 500);
      assert.ok('success' in data);
    });

    test('7.3: Mascot chat router handles prompt payload safely', async () => {
      const res = await fetch(`${BASE_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: 'Hello Anbessa' }),
      });
      const data = await res.json();
      assert.ok(res.status === 200 || res.status === 500);
      assert.ok('success' in data);
    });
  });

  // -------------------------------------------------------------
  // Group 8: Build Artifacts & Secrets Audit
  // -------------------------------------------------------------
  describe('Group 8: Secrets Leak Audit & Source Protection', () => {
    test('8.1: Client bundle files in src/ do not contain hardcoded private keys or tokens', async () => {
      import('node:fs').then(fs => {
        const clientFiles = ['src/App.tsx', 'src/components/Header.tsx', 'src/components/Footer.tsx'];
        for (const file of clientFiles) {
          if (fs.existsSync(file)) {
            const content = fs.readFileSync(file, 'utf-8');
            assert.equal(content.includes('TURSO_AUTH_TOKEN'), false, `File ${file} must not expose TURSO_AUTH_TOKEN`);
            assert.equal(content.includes('password_hash'), false, `File ${file} must not reference password_hash`);
          }
        }
      });
    });
  });
});
