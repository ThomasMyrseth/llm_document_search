"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SignInEmail () {
    const router = useRouter();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false); //do not show password by default
    const [error, setError] = useState<string>();

    function validateForm() {
        if (!email || !password) {
            return false;
        }
        if (!email.includes('@')) {
            return false
        }
        return true
    }
    async function handleLogin() {
        const valid = validateForm();
        if (!valid) {
            alert("Please check that you have filled out all the fields corretly")
            return;
        }
    
        try {
          // Make sure to call the API at the correct path using the App Router format
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: password }),
          });
    
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
    
          const { data, error } = await response.json();
    
          if (error) {
            setError(error.message);
          }
          router.push('/search') //sending teh user to the search portal
          if (data) {
            console.log(data)
            return data;
          }
    
        } catch (err :any) {
          console.error('Error during email login:', err);
          setError(err.message || 'An unexpected error occurred');
        }
    };
    return (
        <div className="max-w-md mx-auto mt-10 p-8 border border-gray-200 rounded-lg shadow-md bg-white">
            <h1 className="text-2xl font-bold text-center text-gray-700 mb-6">Sign In</h1>

            <div className="mb-4">
                <label htmlFor="email1" className="block text-sm font-medium text-gray-600">Email</label>
                <input
                    id="email1"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>

            <div className="mb-4">
                <label htmlFor="password1" className="block text-sm font-medium text-gray-600">Password</label>
                <div className="relative">
                    <input
                        id="password1"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-300"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 px-3 py-2 text-sm text-gray-600 focus:outline-none"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
            </div>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
                onClick={handleLogin}
                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring focus:ring-blue-300"
            >
                Login
            </button>
        </div>
    );
}

export function SignOut() {
    const router = useRouter();
    const [error, setError] = useState<string>(); // Error state

    async function handleSignOut() {
        try {
            // Make sure to call the API at the correct path using the App Router format
            const response = await fetch('/api/auth/signout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const { error } = await response.json();

            if (error) {
                setError(error.message);
            }

            // If sign-out was successful, redirect to the homepage or login page
            router.push('/');
        } catch (err: any) {
            console.error('Error during sign-out:', err);
            setError(err.message || 'An unexpected error occurred');
        }
    }

    return (
        <div className="flex flex-col items-center">
            <button
                onClick={handleSignOut}
                className="py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring focus:ring-red-300"
            >
                Sign Out
            </button>

            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </div>
    );
}

export function SignUpEmail() {
    const router = useRouter();
    const [email, setEmail] = useState<string>(''); // Email state
    const [password, setPassword] = useState<string>(''); // Password state
    const [showPassword, setShowPassword] = useState<boolean>(false); // Toggle password visibility
    const [error, setError] = useState<string>(); // Error state

    function validateForm() {
        if (!email || !password) {
            return false;
        }
        if (!email.includes('@')) {
            return false;
        }
        return true;
    }

    async function handleSignUp() {
        const valid = validateForm();
        if (!valid) {
            alert("Please check that you have filled out all the fields correctly");
            return;
        }

        try {
            // Make sure to call the API at the correct path using the App Router format
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const { data, error } = await response.json();

            if (error) {
                setError(error.message);
                console.log(error)
            }

            if (data) {
                console.log(data)
                router.push('/search'); // Redirect to the search page after successful signup
                return data;
            }

        } catch (err: any) {
            console.error('Error during email sign-up:', err);
            setError(err.message || 'An unexpected error occurred');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-8 border border-gray-200 rounded-lg shadow-md bg-white">
            <h1 className="text-2xl font-bold text-center text-gray-700 mb-6">Sign Up</h1>

            <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-600">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-300"
                />
            </div>

            <div className="mb-4">
                <label htmlFor="password" className="block text-sm font-medium text-gray-600">Password</label>
                <div className="relative">
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-300"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 px-3 py-2 text-sm text-gray-600 focus:outline-none"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
            </div>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
                onClick={handleSignUp}
                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring focus:ring-blue-300"
            >
                Sign Up
            </button>
        </div>
    );
}