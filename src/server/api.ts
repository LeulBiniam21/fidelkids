import { AddisAI } from 'addisai';
import {
  registerUser,
  authenticateUser,
  authenticateSSO,
  updateUserProgress,
  isUsingLocalFallback,
  verifyCertificate,
  issueCertificate,
  shareScore,
  fetchInstitutions,
} from './db.ts';

const ADDIS_API_KEY =
  process.env.ADDIS_API_KEY ||
  'sk_492b728c-197e-4b68-99a9-450f2959b5d2_694f61b8bd672b78ed4e6651d8e60858c7c19092c981a6d8a94abf195aed1bf1';

let addisClient: AddisAI | null = null;
function getAddisClient(): AddisAI {
  if (!addisClient) {
    addisClient = new AddisAI({ apiKey: ADDIS_API_KEY });
  }
  return addisClient;
}

export interface ApiResult {
  status: number;
  data: any;
}

export async function processApiRequest(
  method: string,
  pathname: string,
  searchParams: URLSearchParams,
  body: any
): Promise<ApiResult> {
  // 0. Health check
  if (method === 'GET' && pathname === '/api/health') {
    return {
      status: 200,
      data: {
        status: 'healthy',
        service: 'FidelKids DET Engine & API',
        isLocalFallback: isUsingLocalFallback(),
        timestamp: new Date().toISOString(),
      },
    };
  }

  // 1. Auth: Sign up
  if (method === 'POST' && pathname === '/api/auth/signup') {
    try {
      const user = await registerUser(body || {});
      return {
        status: 200,
        data: {
          success: true,
          user,
          isLocalFallback: isUsingLocalFallback(),
        },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 2. Auth: Log in
  if (method === 'POST' && pathname === '/api/auth/login') {
    try {
      const user = await authenticateUser(body?.email, body?.password);
      return {
        status: 200,
        data: {
          success: true,
          user,
          isLocalFallback: isUsingLocalFallback(),
        },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 3. Auth: SSO
  if (method === 'POST' && pathname === '/api/auth/sso') {
    try {
      const user = await authenticateSSO({
        provider: body?.provider || 'Google',
        email: body?.email,
        name: body?.name,
      });
      return {
        status: 200,
        data: {
          success: true,
          user,
          isLocalFallback: isUsingLocalFallback(),
        },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 3.5. Save User Progress & 24h Streak Timestamp
  if (method === 'POST' && pathname === '/api/user/progress') {
    try {
      const result = await updateUserProgress({
        userId: body?.userId,
        energy: Number(body?.energy ?? 5),
        streak: Number(body?.streak ?? 1),
        flowers: Number(body?.flowers ?? 10),
        completedNodes: Array.isArray(body?.completedNodes) ? body.completedNodes : [1],
        lastActivityAt: Number(body?.lastActivityAt ?? Date.now()),
      });
      return { status: 200, data: result };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 4. Certificate Verification
  if (method === 'POST' && pathname === '/api/certificates/verify') {
    try {
      const verification = await verifyCertificate(body?.verificationCode || '');
      return {
        status: 200,
        data: { success: true, verification },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 5. Issue Certificate
  if (method === 'POST' && pathname === '/api/certificates/issue') {
    try {
      const cert = await issueCertificate(body || {});
      return {
        status: 200,
        data: { success: true, certificate: cert },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 6. Score Share Grant
  if (method === 'POST' && pathname === '/api/certificates/share') {
    try {
      const share = await shareScore(body || {});
      return {
        status: 200,
        data: { success: true, share },
      };
    } catch (err: any) {
      return {
        status: 400,
        data: { success: false, error: err.message },
      };
    }
  }

  // 7. Institutions Directory
  if (method === 'GET' && pathname === '/api/institutions') {
    try {
      const query = searchParams.get('q') || '';
      const list = await fetchInstitutions(query);
      return {
        status: 200,
        data: { success: true, institutions: list },
      };
    } catch (err: any) {
      return {
        status: 500,
        data: { success: false, error: err.message },
      };
    }
  }

  // 8. Addis AI: TTS
  if (method === 'POST' && pathname === '/api/ai/tts') {
    try {
      const addis = getAddisClient();
      const text = body?.text || 'ሰላም ልጆች!';
      const language = body?.language || 'am';
      const voiceId = body?.voiceId || 'am-hamen';

      const clip = await addis.voice.generate({
        language,
        voiceId,
        text,
      });

      return {
        status: 200,
        data: {
          success: true,
          audioUrl: clip.audioUrl,
          durationSeconds: clip.durationSeconds,
          voiceName: clip.voiceName,
        },
      };
    } catch (err: any) {
      return {
        status: 500,
        data: { success: false, error: err.message },
      };
    }
  }

  // 9. Addis AI: Translation
  if (method === 'POST' && pathname === '/api/ai/translate') {
    try {
      const addis = getAddisClient();
      const text = body?.text || '';
      const from = body?.from || 'en';
      const to = body?.to || 'am';

      const result = await addis.translate.create({
        from,
        to,
        text,
      });

      return {
        status: 200,
        data: {
          success: true,
          translatedText: result.text,
          sourceLanguage: result.sourceLanguage,
          targetLanguage: result.targetLanguage,
        },
      };
    } catch (err: any) {
      return {
        status: 500,
        data: { success: false, error: err.message },
      };
    }
  }

  // 10. Addis AI: Chat
  if (method === 'POST' && pathname === '/api/ai/chat') {
    try {
      const addis = getAddisClient();
      const prompt = body?.prompt || 'ሰላም';

      const completion = await addis.chat.completions.create({
        model: 'addis-1-alef',
        messages: [
          {
            role: 'system',
            content:
              'You are Anbessa, a cheerful, kid-friendly Ethiopian lion mascot who helps children learn Amharic and Ge\'ez. Always reply in encouraging, short sentences with Amharic and English translation, and include kid emojis like 🦁, 🌟, 🌼.',
          },
          { role: 'user', content: prompt },
        ],
        max_tokens: 150,
      });

      const reply =
        completion.choices?.[0]?.message?.content ||
        'እንኳን ደህና መጣችሁ! (Welcome!) 🦁';

      return {
        status: 200,
        data: { success: true, reply },
      };
    } catch (err: any) {
      return {
        status: 500,
        data: { success: false, error: err.message },
      };
    }
  }

  return {
    status: 404,
    data: { success: false, error: `Route not found: ${method} ${pathname}` },
  };
}

/**
 * Node HTTP / Vite connect middleware handler
 */
export async function handleNodeMiddleware(req: any, res: any, next: any) {
  const rawUrl = req.url || '';
  if (!rawUrl.startsWith('/api/')) {
    return next();
  }

  const parsedUrl = new URL(rawUrl, 'http://localhost');
  const pathname = parsedUrl.pathname;
  const method = req.method || 'GET';

  let body: any = {};
  if (method !== 'GET' && method !== 'HEAD') {
    try {
      const rawBody = await new Promise<string>((resolve, reject) => {
        let acc = '';
        req.on('data', (c: any) => (acc += c));
        req.on('end', () => resolve(acc));
        req.on('error', reject);
      });
      body = rawBody ? JSON.parse(rawBody) : {};
    } catch (e: any) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload' }));
      return;
    }
  }

  const result = await processApiRequest(method, pathname, parsedUrl.searchParams, body);
  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result.data));
}
