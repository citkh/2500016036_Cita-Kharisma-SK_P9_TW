
import { useParams, useNavigate } from 'react-router-dom';
import songs from '../data/songs';

function SongDetail() {

  const { id } = useParams();
  const navigate = useNavigate();

  const song = songs.find((item) => item.id === id);

  if (!song) {
    return (
      <div className="container not-found">
        <h1>Song Not Found</h1>
        <p>Lagu yang kamu cari tidak tersedia.</p>

        <button
          className="main-button"
          onClick={() => navigate('/songs')}
        >
          Back to Songs
        </button>
      </div>
    );
  }

  return (
    <div className="container detail-page">

      <button
        className="back-button"
        onClick={() => navigate(-1)}
      >
        ← Kembali
      </button>

      <div className="detail-content">

        <img src={song.image} alt={song.album} />

        <div className="detail-info">

          <span className="song-genre">{song.genre}</span>

          <h1>{song.title}</h1>

          <p><strong>Artist:</strong> {song.artist}</p>

          <p><strong>Album:</strong> {song.album}</p>

          <p><strong>Genre:</strong> {song.genre}</p>

          <p><strong>Release Year:</strong> {song.year}</p>

          <p><strong>Duration:</strong> {song.duration}</p>

          <h3>About This Song</h3>

          <p>{song.description}</p>

        </div>

      </div>

    </div>
  );
}

export default SongDetail;
