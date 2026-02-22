import React, { useState } from 'react';
import { Lock, Mail, Settings, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API_URL = 'https://nonexponential-repulsively-kip.ngrok-free.dev/auth/login';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address.');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true'
                },
                body: JSON.stringify({ email, password }),
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.msg || 'Authentication failed');
                setLoading(false);
                return;
            }

            // Role Validation based on backend ENUM ('admin', 'customer', 'provider')
            // Only 'admin' should have access to the Admin Dashboard
            if (data.role !== 'admin') {
                setError('Access denied. Admin privileges required.');
                setLoading(false);
                return;
            }

            onLogin(data.name || data.email.split('@')[0]);

        } catch (err) {
            console.error('Login Error:', err);
            setError('Connection failed. Please check your internet or try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen bg-homefix-secondary flex items-center justify-center p-6'>
            <div className='max-w-md w-full animate-in fade-in zoom-in duration-500'>
                {/* Logo Section */}
                <div className='text-center mb-10'>
                    <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-[#00D2FF] to-homefix-accent rounded-3xl shadow-xl shadow-homefix-accent/20 mb-4 rotate-3 border-2 border-white'>
                        <Settings className='w-10 h-10 text-white animate-spin-slow' />
                    </div>
                    <h1 className='text-3xl font-black text-homefix-text'>HomeFix <span className='text-homefix-accent'>Project</span></h1>
                    <p className='text-homefix-text/50 font-medium mt-2'>Welcome back! Please login to your account.</p>
                </div>

                {/* Login Form */}
                <div className='bg-homefix-bg rounded-[32px] border border-homefix-secondary p-8 shadow-sm'>
                    <form onSubmit={handleSubmit} className='space-y-6'>
                        {error && (
                            <div className="p-3 text-xs font-bold text-homefix-alert bg-homefix-alert/10 rounded-xl border border-homefix-alert/20">
                                {error}
                            </div>
                        )}
                        <div className='space-y-2'>
                            <label className='text-xs font-bold text-homefix-text/50 uppercase tracking-widest px-1'>Email Address</label>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-homefix-text/30 group-focus-within:text-homefix-primary transition-colors'>
                                    <Mail className='w-5 h-5' />
                                </div>
                                <input
                                    type='email'
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-gray-50 px-5 py-4 pl-12 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
                                    placeholder='youssef@gmail.com'
                                />
                            </div>
                        </div>

                        <div className='space-y-2'>
                            <div className='flex justify-between px-1'>
                                <label className='text-xs font-bold text-homefix-text/50 uppercase tracking-widest'>Password</label>
                                <a href='#' className='text-xs font-bold text-homefix-accent hover:underline'>Forgot?</a>
                            </div>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-homefix-text/30 group-focus-within:text-homefix-primary transition-colors'>
                                    <Lock className='w-5 h-5' />
                                </div>
                                <input
                                    type='password'
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-gray-50 px-5 py-4 pl-12 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
                                    placeholder='••••••••'
                                />
                            </div>
                        </div>

                        <button
                            type='submit'
                            disabled={loading}
                            className='w-full py-4 bg-gradient-to-r from-homefix-primary to-homefix-accent text-white rounded-2xl font-black shadow-xl shadow-homefix-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {loading ? 'Authenticating...' : 'Sign In'}
                            {!loading && <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />}
                        </button>
                    </form>
                </div>

                <p className='text-center mt-8 text-sm text-homefix-text/40'>
                    Don't have an account? <span className='text-homefix-primary font-bold cursor-pointer hover:underline'>Contact Support</span>
                </p>
            </div>
        </div>
    );
};

export default Login;
