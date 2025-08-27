import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';

function AuthPage() {
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

    const handleAuthSuccess = () => {
        alert("Autentificare reușită! Vei fi redirecționat.");
    };

    return (
        <main className="flex items-center justify-center min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))] p-4">
            {authMode === 'login' ? (
                <LoginForm
                    onLoginSuccess={handleAuthSuccess}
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