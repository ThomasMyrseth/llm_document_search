"use client"
import { useState } from 'react';

export function SSOLoginPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSSOLogin = async () => {
    const domain = email.split('@')[1]; // Extract the domain from the email address

    try {
      // Make sure to call the API at the correct path using the App Router format
      const response = await fetch('/api/auth/sso-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const { data, error } = await response.json();

      if (error) {
        setError(error.message);
      }

      if (data?.url) {
        // Redirect the user on the client side
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Error during SSO login:', err);
      setError(err.message || 'An unexpected error occurred');
    }
  };

  return (
    <div>
      <h1>SSO Login</h1>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSSOLogin}>Sign in with SSO</button>
      {error && <p>{error}</p>}
    </div>
  );
}