import React, { useState } from 'react';
import { AxiosError } from 'axios';
import {login, type User} from '../authentification/authService';

type LoginFormProps = {
    onLoginSuccess: (user: User) => void;
    onSwitchToSignup: () => void;
};

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess, onSwitchToSignup }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            const response = await login(email, password);
            onLoginSuccess(response.user);
        } catch (err) {
            if (err instanceof AxiosError && err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError('Login failed. Please try again.');
            }
        }
    };

    return (
        <div className="w-full max-w-sm p-8 space-y-6 bg-[hsl(var(--card))] rounded-xl shadow-md">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Welcome Back</h1>
                <p className="text-[hsl(var(--muted-foreground))]">Please enter your details to sign in.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input
                        id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                        className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                    />
                </div>
                <div className="space-y-1">
                    <label htmlFor="password" className="text-sm font-medium">Password</label>
                    <input
                        id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                        className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
                    />
                </div>

                {error && <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>}

                <button
                    type="submit"
                    className="w-full py-2 font-semibold rounded-md bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:opacity-90 transition-opacity"
                >
                    Sign In
                </button>
            </form>

            <p className="text-sm text-center text-[hsl(var(--muted-foreground))]">
                Don't have an account?{' '}
                <button type="button" onClick={onSwitchToSignup} className="font-semibold text-[hsl(var(--primary))] hover:underline">
                    Sign Up
                </button>
            </p>
        </div>
    );
};

export default LoginForm;
