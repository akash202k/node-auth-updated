import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';
import OtpVerification from '../components/OtpVerification';

type AuthMode = 'login' | 'signup' | 'otp';

const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [signupEmail, setSignupEmail] = useState('');

  const handleSignupSuccess = (email: string) => {
    setSignupEmail(email);
    setMode('otp');
  };

  const handleBackToSignup = () => {
    setMode('signup');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h1 className="text-center text-3xl font-extrabold text-gray-900">
            Notes App
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            Keep your thoughts organized
          </p>
        </div>

        {mode === 'login' && (
          <LoginForm onSwitchToSignup={() => setMode('signup')} />
        )}

        {mode === 'signup' && (
          <SignupForm
            onSwitchToLogin={() => setMode('login')}
            onSignupSuccess={handleSignupSuccess}
          />
        )}

        {mode === 'otp' && (
          <OtpVerification
            email={signupEmail}
            onBack={handleBackToSignup}
          />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
