// src/components/LoginCard.jsx
import React, { useState } from "react";
import "../App.css";

export default function LoginCard() {
  const [showPwd, setShowPwd] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Replace with your auth call
    alert("Signed in! (wire your API here)");
  }

  return (
    <div className="card" role="dialog" aria-labelledby="loginTitle">
      <div className="logoRow">
        <div className="logo" aria-hidden="true">
          {/* inline chain-link svg */}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1.2 1.2"
                  stroke="url(#g1)" strokeWidth="2" strokeLinecap="round" />
            <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 1 0 7 7l1.2-1.2"
                  stroke="url(#g2)" strokeWidth="2" strokeLinecap="round" />
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="24" y2="24">
                <stop stopColor="#00e5ff"/><stop offset="1" stopColor="#7c4dff"/>
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="24" x2="24" y2="0">
                <stop stopColor="#00ffa3"/><stop offset="1" stopColor="#00e5ff"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <h1 id="loginTitle" className="brand">DPPAS</h1>
          <div className="muted">Secure access to your decentralized portal</div>
        </div>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" className="input" type="email" placeholder="you@domain.com" required />

        <div>
          <div className="row">
            <label className="label" htmlFor="password">Password</label>
            <button
              type="button"
              className="label"
              onClick={() => setShowPwd(s => !s)}
              aria-label="Toggle password visibility"
              style={{ background:"none", border:"0", cursor:"pointer", color:"var(--primary)" }}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="password"
            className="input"
            type={showPwd ? "text" : "password"}
            placeholder="••••••••"
            required
          />
          <small className="hint">Use 8+ characters with a mix of letters & numbers.</small>
        </div>

        <button className="btn" type="submit">Sign in</button>

        <div className="divider">or</div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={() => alert("Connect Wallet clicked (hook up Web3 provider)")}>
          {/* simple wallet icon */}
          <span style={{marginRight:8}} aria-hidden>🦊</span>
          Connect Wallet
        </button>

        <div className="links">
          <a href="#">Forgot password?</a>
          <a href="#">Create account</a>
        </div>
      </form>
    </div>
  );
}