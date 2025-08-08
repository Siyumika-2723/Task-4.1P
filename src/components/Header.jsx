import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">DEV@Deakin</div>
      <input className="search" placeholder="Search..." />
      <div className="auth-buttons">
        <button>Post</button>
        <button>Login</button>
      </div>
    </header>
  );
}
