import React, { useState } from 'react';

export default function SubscribeBar() {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append('email', email);

    const response = await fetch('http://localhost:8080/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (response.ok) {
      alert('Subscribed successfully!');
    } else {
      alert('Subscription failed.');
    }
  };

  return (
    <form className="subscribe-bar" onSubmit={handleSubmit}>
      <span>SIGN UP FOR OUR DAILY INSIDER</span>
      <input
        placeholder="Enter your email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Subscribe</button>
    </form>
  );
}