
import { Link } from 'react-router-dom';

function SongCard({ song }) {
  return (
    <div className="song-card">

      <img src={song.image} alt={song.album} />

      <div className="song-info">

        <span className="song-genre">
          {song.genre}
        </span>

        <h3>{song.title}</h3>

        <p>{song.artist}</p>

        <Link
          to={`/songs/${song.id}`}
          className="detail-button"
        >
          Lihat Detail
        </Link>

      </div>

    </div>
  );
}

export default SongCard;
