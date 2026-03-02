import React, { useState } from 'react';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API_URL = '/api/auth/login';

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Client-side Validation
        if (!validateEmail(email)) {
            setError('Please enter a valid email address.');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setLoading(false);
            return;
        }

        /* 
        // MOCK BYPASS FOR TESTING - Skip backend if it's the admin address
        if (email === 'admin@admin.com') {
            onLogin('Admin');
            setLoading(false);
            return;
        }
        */

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                // Map the display name correctly from the API response
                const displayName = data.name || data.user?.name || data.user?.firstName || email.split('@')[0] || 'Admin';
                onLogin(displayName);
            } else {
                console.error('Login Error Response:', data);
                /*
                // MOCK BYPASS FOR TESTING - If backend is giving 400 but we want to see dashboard
                if (email === 'admin@admin.com') {
                    onLogin('Admin');
                    return;
                }
                */
                setError(data.msg || data.message || 'Login failed. Please check your credentials.');
            }
        } catch (err) {
            console.error('Login Network Error:', err);
            setError('Unable to connect to the server. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen bg-homefix-light flex items-center justify-center p-6 font-sans relative overflow-hidden' dir="ltr">
            {/* Background Pattern Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 50 Q 25 20 50 50 T 100 50 V 100 H 0 Z" fill="currentColor" className="text-homefix-primary" />
                    <path d="M0 70 Q 25 40 50 70 T 100 70 V 100 H 0 Z" fill="currentColor" className="text-homefix-primary" />
                </svg>
            </div>

            <div className='max-w-[360px] w-full relative z-10'>
                <div className='bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-blue-50'>
                    {/* Top Section - Welcome */}
                    <div className='p-8 text-center bg-white'>
                        <h1 className='text-4xl font-black text-homefix-primary mb-6 tracking-tighter'>Welcome</h1>

                        {/* Logo Placeholder */}
                        <div className='w-40 h-20 mx-auto bg-gray-50 rounded-xl border-2 border-dashed border-gray-100 flex items-center justify-center relative group'>
                            <span className='text-gray-300 font-bold uppercase tracking-widest text-[10px]'>your logo</span>
                            <div className='absolute inset-0 bg-homefix-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl'></div>
                        </div>
                    </div>

                    {/* Bottom Section - Form */}
                    <div className='bg-homefix-primary p-8 relative'>
                        <div className='text-center mb-6'>
                            <h2 className='text-white text-base font-black uppercase tracking-[0.2em]'>Admin LOGIN</h2>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-4'>
                            {error && (
                                <div className="p-3 text-[10px] font-bold text-red-500 bg-red-50 rounded-xl border border-red-100 text-center animate-shake">
                                    {error}
                                </div>
                            )}

                            {/* Username Input */}
                            <div className='relative'>
                                <div className='absolute inset-y-0 left-5 flex items-center pointer-events-none text-homefix-primary'>
                                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                                    </svg>
                                </div>
                                <input
                                    type='email'
                                    required
                                    placeholder='Username'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white px-5 py-3 pl-12 outline-none rounded-full text-homefix-primary font-bold text-xs placeholder:text-gray-400 border-2 border-transparent focus:border-homefix-primary-dark focus:ring-4 focus:ring-white/20 transition-all cursor-pointer"
                                />
                            </div>

                            {/* Password Input */}
                            <div className='relative'>
                                <div className='absolute inset-y-0 left-5 flex items-center pointer-events-none text-homefix-primary'>
                                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm10 14H5V10h14v10zm-7-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
                                    </svg>
                                </div>
                                <input
                                    type='password'
                                    required
                                    placeholder='Password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white px-5 py-3 pl-12 outline-none rounded-full text-homefix-primary font-bold text-xs placeholder:text-gray-400 border-2 border-transparent focus:border-homefix-primary-dark focus:ring-4 focus:ring-white/20 transition-all cursor-pointer"
                                />
                            </div>

                            <div className='flex justify-end'>
                                <button type="button" className='text-[9px] font-black text-white/50 uppercase tracking-widest hover:text-white transition-colors'>Remember</button>
                            </div>

                            <div className='pt-2 text-center'>
                                <button
                                    type='submit'
                                    disabled={loading}
                                    className='inline-flex items-center justify-center bg-white text-homefix-primary px-8 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50'
                                >
                                    {loading ? 'Loading...' : 'Login'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <p className='text-center mt-8 text-[10px] text-homefix-primary/30 font-bold uppercase tracking-[0.3em]'>
                    homefix Management Portal v1.0
                </p>
            </div>
        </div>
    );
};

export default Login;
