import React from 'react';
import type { Painting } from '../types/painting';

interface ThumbnailListProps {
  paintings: Painting[];
  selectedId: number | undefined;
  onSelect: (painting: Painting) => void;
}

export const ThumbnailList: React.FC<ThumbnailListProps> = ({
  paintings,
  selectedId,
  onSelect,
}) => {
  return (
    <div className="thumbnail-list">
      {paintings.map((item) => {
        const isActive = item.id === selectedId;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className={`thumbnail-btn ${isActive ? 'active' : ''}`}
            title={item.title}
          >
            <img src={item.imageUrl} alt={item.title} />
          </button>
        );
      })}
    </div>
  );
};