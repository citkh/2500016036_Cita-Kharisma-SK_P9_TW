
import { Link } from 'react-router-dom';
import songs from '../data/songs';
import SongCard from '../components/SongCard';

function Home() {
  return (
    <div>

      <section className="hero">

        <div className="hero-content">
          <p className="hero-label">WELCOME TO MUSICTIME</p>

          <h1>Music For Every Moment</h1>

          <p>
            Temukan berbagai lagu menarik dari berbagai genre.
            Nikmati musik favoritmu dan temukan lagu baru
            yang sesuai dengan suasana hatimu.
          </p>

          <Link to="/songs" className="main-button">
            Explore Songs
          </Link>
        </div>

      </section>

      <section className="container">

        <div className="section-heading">
          <div>
            <p className="small-title">YOUR MUSIC COLLECTION</p>
            <h2>Popular Songs</h2>
          </div>

          <Link to="/songs" className="see-all">
            See All →
          </Link>
        </div>

        <div className="song-grid">
          {songs.slice(0, 3).map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>

      </section>

    </div>
  );
}

export default Home;
