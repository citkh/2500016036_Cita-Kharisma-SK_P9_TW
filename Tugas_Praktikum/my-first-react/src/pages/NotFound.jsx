
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container not-found">

      <h1>404</h1>

      <h2>Halaman Tidak Ditemukan</h2>

      <p>
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>

      <Link to="/" className="main-button">
        Kembali ke Home
      </Link>

    </div>
  );
}

export default NotFound;
