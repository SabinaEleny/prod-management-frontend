import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { signup, type SignupData } from '../authentification/authService';

type SignupFormProps = {
    onSignupSuccess: () => void;
    onSwitchToLogin: () => void;
};

const SignupForm: React.FC<SignupFormProps> = ({ onSignupSuccess, onSwitchToLogin }) => {
    const [formData, setFormData] = useState<SignupData>({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await signup(formData);
            alert('Account created successfully! Please log in.');
            onSignupSuccess();
        } catch (err) {
            if (err instanceof AxiosError && err.response?.data?.message) {
                setError(err.response.data.message);
            } else { setError('Signup failed. Please try again.'); }
        }
    };

    return (
        <div className="w-full max-w-sm p-8 space-y-6 bg-[hsl(var(--card))] rounded-xl shadow-md">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Create an Account</h1>
                <p className="text-[hsl(var(--muted-foreground))]">Enter your details to get started.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                    <input name="firstName" type="text" value={formData.firstName} onChange={handleChange} required className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                    <input name="lastName" type="text" value={formData.lastName} onChange={handleChange} required className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="password" className="text-sm font-medium">Password</label>
                    <input name="password" type="password" value={formData.password} onChange={handleChange} required className="w-full px-3 py-2 bg-transparent border rounded-md border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"/>
                </div>

                {error && <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>}

                <button type="submit" className="w-full py-2 font-semibold rounded-md bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:opacity-90 transition-opacity">
                    Sign Up
                </button>
            </form>

            <p className="text-sm text-center text-[hsl(var(--muted-foreground))]">
                Already have an account?{' '}
                <button type="button" onClick={onSwitchToLogin} className="font-semibold text-[hsl(var(--primary))] hover:underline">
                    Sign In
                </button>
            </p>
        </div>
    );
};

export default SignupForm;