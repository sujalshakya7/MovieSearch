import { Route, Routes } from 'react-router-dom';
import './css/App.css'

import MovieCard from './components/MovieCard'
import Home from './components/pages/Home';
import Favourite from './components/pages/Favourites';
import NavBar from './components/NavBar';
import { MovieProvider } from './contexts/MovieContext';

function App() {
  const movienum = 2;


  return (
    <MovieProvider>
      <NavBar />
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favourites" element={<Favourite />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
