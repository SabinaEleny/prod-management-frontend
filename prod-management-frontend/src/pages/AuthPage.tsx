import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';
import type { User as UserData } from '../authentification/authService';

type AuthPageProps = {
    onAuthSuccess: (user: UserData) => void;
};

function AuthPage({ onAuthSuccess }: AuthPageProps) {
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')

    return (
        <main className="flex items-center justify-center min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))] p-4">
            {authMode === 'login' ? (
                <LoginForm
                    onLoginSuccess={onAuthSuccess}
                    onSwitchToSignup={() => setAuthMode('signup')}
                />
            ) : (
                <SignupForm
                    onSignupSuccess={() => setAuthMode('login')}
                    onSwitchToLogin={() => setAuthMode('login')}
                />
            )}
        </main>
    );
}


export default AuthPage;