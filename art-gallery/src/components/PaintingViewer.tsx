import React from 'react';
import type { Painting } from '../types/painting';

interface PaintingViewerProps {
  painting: Painting | null;
}

export const PaintingViewer: React.FC<PaintingViewerProps> = ({ painting }) => {
  if (!painting) {
    return <div className="viewer-empty">Выберите картину для просмотра</div>;
  }

  return (
    <div className="painting-viewer">
      <div className="main-image-wrapper">
        <img
          src={painting.imageUrl}
          alt={painting.title}
          className="main-image"
        />
      </div>

      <div className="painting-info">
        <h2>{painting.title}</h2>
        <ul>
          <li><strong>Автор:</strong> {painting.author}</li>
          <li><strong>Год создания:</strong> {painting.year}</li>
          <li><strong>Размеры:</strong> {painting.dimensions}</li>
          <li><strong>Местонахождение:</strong> {painting.location}</li>
        </ul>
      </div>
    </div>
  );
};