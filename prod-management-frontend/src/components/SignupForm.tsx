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
        <div className="w-full max-w-sm p-8 space-y-6 bg-[var(--background)] text-[var(--card-foreground)] rounded-2xl shadow-xl border border-transparent">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">Create an Account</h1>
                <p className="text-[var(--muted-foreground)]">Enter your details to get started.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                    <input name="firstName" type="text" value={formData.firstName} onChange={handleChange} required className="w-full px-4 py-2 bg-transparent border rounded-md border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                    <input name="lastName" type="text" value={formData.lastName} onChange={handleChange} required className="w-full px-4 py-2 bg-transparent border rounded-md border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 bg-transparent border rounded-md border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"/>
                </div>
                <div className="space-y-1">
                    <label htmlFor="password" className="text-sm font-medium">Password</label>
                    <input name="password" type="password" value={formData.password} onChange={handleChange} required className="w-full px-4 py-2 bg-transparent border rounded-md border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"/>
                </div>

                {error && <p className="text-sm text-center text-[var(--destructive)] pt-2">{error}</p>}

                <button type="submit" className="w-full py-2.5 font-semibold rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 transition-opacity">
                    Sign Up
                </button>
            </form>

            <p className="text-sm text-center text-[var(--muted-foreground)]">
                Already have an account?{' '}
                <button type="button" onClick={onSwitchToLogin} className="font-semibold text-[var(--primary)] hover:underline">
                    Sign In
                </button>
            </p>
        </div>
    );
};

export default SignupForm;