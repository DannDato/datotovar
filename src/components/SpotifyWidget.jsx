import { useEffect, useState } from 'react';

const SpotifyWidget = () => {
  const [trackId, setTrackId] = useState('');

  useEffect(() => {
    // IDs de algunas canciones del artista (ejemplos)
    const trackIds = [
      '5TMlDvCbDsvQYkvU1uMCF9', // Artist ID para embedding
    ];
  }, []);

  return (
    <div className="fixed bottom-10 left-10 w-1/2 flex justify-center hidden md:flex">
      <div className="w-120 overflow-hidden" style={{ filter: 'hue-rotate(-10deg) saturate(1.2)' }}>
        <iframe
          style={{
            borderRadius: '15px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)'
          }}
          src="https://open.spotify.com/embed/artist/5TMlDvCbDsvQYkvU1uMCF9?utm_source=generator&theme=0"
          width="100%"
          height="80"
          frameBorder="0"
          allowFullScreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default SpotifyWidget;
