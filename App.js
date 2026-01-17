// src/App.jsx
import { useState } from 'react';
import './App.css';

function App() {
  const [mode, setMode] = useState('signin'); 

  const switchTo = (newMode) => {
    setMode(newMode);
  };

  return (
    <div className="auth-page">
      <div className={`split-screen ${mode}`}>
        <div className="left-section">
          <div className="branding">
            <div className="logo">
              <span className="logo-star">✦</span>
              FreshFlod
            </div>

            <div className="promo">
              {mode === 'signin' && (
                <>
                  <h2>Welcome back</h2>
                  <p>Sign in to track your laundry orders easily</p>
                  <button className="switch-btn" onClick={() => switchTo('signup')}>
                    Don't have an account? Sign Up
                  </button>
                </>
              )}

              {mode === 'signup' && (
                <>
                  <h2>Join FreshFlod</h2>
                  <p>Premium laundry service • Fast delivery • Top quality</p>
                  <button className="switch-btn" onClick={() => switchTo('signin')}>
                    Already have an account? Sign In
                  </button>
                </>
              )}

              {mode === 'forgot' && (
                <>
                  <h2>Forgot Password?</h2>
                  <p>No worries! We'll send you a reset link</p>
                  <button className="switch-btn" onClick={() => switchTo('signin')}>
                    Back to Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT - Form */}
        <div className="right-section">
          <div className="form-wrapper">
            <h1 className="form-title">
              {mode === 'signin' && 'Sign In'}
              {mode === 'signup' && 'Sign Up'}
              {mode === 'forgot' && 'Reset Password'}
            </h1>

            <form className="auth-form">
              <div className="input-box">
                <span className="input-icon">✉️</span>
                <input type="email" placeholder="Email" required className="input" />
              </div>

              {mode !== 'forgot' && (
                <div className="input-box">
                  <span className="input-icon">🔒</span>
                  <input type="password" placeholder="Password" required className="input" />
                </div>
              )}

              {mode === 'signup' && (
                <div className="input-box">
                  <span className="input-icon">🔒</span>
                  <input type="password" placeholder="Confirm Password" required className="input" />
                </div>
              )}

              {mode === 'forgot' ? (
                <button type="submit" className="main-btn">
                  Send Reset Link
                </button>
              ) : (
                <button type="submit" className="main-btn">
                  {mode === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              )}

              {mode === 'signin' && (
                <button type="button" className="forgot-btn" onClick={() => switchTo('forgot')}>
                  Forgot Password?
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;