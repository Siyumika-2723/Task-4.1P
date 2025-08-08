import React from 'react';
import Card from './Card';

export default function CardList({ items, isTutorial }) {
  return (
    <div className="card-list">
      {items.map(item => (
        <Card key={item.id} item={item} isTutorial={isTutorial} />
      ))}
      <button className="btn-view-all">
        See all {isTutorial ? 'tutorials' : 'articles'}
      </button>
    </div>
  );
}