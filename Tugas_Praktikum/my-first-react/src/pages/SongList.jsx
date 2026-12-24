
import { useState, useEffect } from 'react';
import songs from '../data/songs';
import SongCard from '../components/SongCard';

function SongList() {

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Semua');

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);

  }, []);

  const filteredSongs = songs.filter((song) => {

    const matchTitle = song.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchGenre =
      genre === 'Semua' || song.genre === genre;

    return matchTitle && matchGenre;

  });

  return (
    <div className="container">

      <div className="page-heading">
        <p className="small-title">MUSIC COLLECTION</p>
        <h1>Explore Songs</h1>
        <p>Find your favorite songs here.</p>
      </div>

      <div className="filter-container">

        <input
          type="text"
          placeholder="Search song..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="Semua">All Genres</option>
          <option value="Pop">Pop</option>
          <option value="R&B">R&B</option>
          <option value="Indie">Indie</option>
          <option value="Alternative">Alternative</option>
        </select>

      </div>

      {loading ? (
        <p className="loading">Loading songs...</p>
      ) : (
        <div className="song-grid">

          {filteredSongs.length > 0 ? (
            filteredSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))
          ) : (
            <p className="empty-message">
              Lagu tidak ditemukan.
            </p>
          )}

        </div>
      )}

    </div>
  );
}

export default SongList;
