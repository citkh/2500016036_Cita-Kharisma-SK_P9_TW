
import { Routes, Route, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import SongList from './pages/SongList';
import SongDetail from './pages/SongDetail';
import NotFound from './pages/NotFound';

import './App.css';

function Layout() {
  return (
    <div className="app-layout">

      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

function App() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />

        <Route path="songs" element={<SongList />} />

        <Route path="songs/:id" element={<SongDetail />} />

        <Route path="about" element={<About />} />

        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}

export default App;
