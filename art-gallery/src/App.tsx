import { useState, useEffect } from 'react';
import type { Painting } from './types/painting';
import { PaintingViewer } from './components/PaintingViewer';
import { ThumbnailList } from './components/ThumbnailList';
import './App.css';

export function App() {
  // Хук useState: храним список всех картин, выбранную картину, статус загрузки и ошибку
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Хук useEffect: тянем JSON с "сервера" при первом рендере страницы
  useEffect(() => {
    const fetchPaintings = async () => {
      try {
        const response = await fetch('/paintings.json');
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        const data: Painting[] = await response.json();
        setPaintings(data);
        
        // По умолчанию сразу открываем первую картину, как на картинке в задании
        if (data.length > 0) {
          setSelectedPainting(data[0]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    };

    fetchPaintings();
  }, []);

  if (loading) return <div className="status-msg">Загрузка галереи...</div>;
  if (error) return <div className="status-msg error">Ошибка: {error}</div>;

  return (
    <div className="gallery-container">
      <h1>Картинная галерея</h1>
      
      <PaintingViewer painting={selectedPainting} />
      
      <ThumbnailList
        paintings={paintings}
        selectedId={selectedPainting?.id}
        onSelect={(painting) => setSelectedPainting(painting)}
      />
    </div>
  );
}

export default App;