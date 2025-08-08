import React from 'react';

export default function Card({ item, isTutorial }) {
  return (
    <div className="card">
      <img src={item.img} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <div className="card-footer">
        <span>⭐ {item.rating}</span>
        <span>{item.author}</span>
      </div>
    </div>
  );
}