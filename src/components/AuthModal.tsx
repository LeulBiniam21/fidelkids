import React from 'react';
import { AuthForm, type UserProfile } from './AuthForm';

interface AuthModalProps {
  isOpen: boolean;
  isSignUp: boolean;
  onClose: () => void;
  onToggleMode: () => void;
  onAuthSuccess: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  isSignUp,
  onClose,
  onToggleMode,
  onAuthSuccess,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="auth-modal-dialog slide-down" onClick={(e) => e.stopPropagation()}>
        <AuthForm
          isSignUp={isSignUp}
          onToggleMode={onToggleMode}
          onAuthSuccess={(profile) => {
            onAuthSuccess(profile);
            onClose();
          }}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
