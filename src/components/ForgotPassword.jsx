import React, { useState } from 'react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ marginTop: '250px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color:'black', fontSize: '24px', marginBottom: '1rem' }}>Forgot Password</h2>
        {submitted ? (
          <p style={{ color: 'green' }}>Reset link sent to <strong style={{ color: 'green' }}>{email}</strong></p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #ccc' }}
              required
            />
            <button
              type="submit"
              style={{
                width: '40%',
                background: '#3366ff',
                color: '#fff',
                
                marginLeft: '28%',
                paddingLeft: '5px',
                paddingTop: '20px',
                paddingRight: '5px',
                paddingBottom: '20px',
                borderRadius: '8px',
                border: 'none',
              }}
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
