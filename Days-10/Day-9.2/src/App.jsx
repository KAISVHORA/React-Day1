
import { Route, Routes } from 'react-router-dom';
import './App.css'
import Navbars from './FavouritesContext/components/Navbars';
import Navbar from './ThemeContext/navbar/Navbar';
import TodoApp from './Todo-Reducer/component/TodoApp';
import Home from './FavouritesContext/pages/Home';
import Favourites from './FavouritesContext/pages/Favourites';

function App() {
  return (
    <div className="mx-auto max-w-[80%]">
      <Navbar />
      <TodoApp />
      <div>
        <Navbars />
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/favourites' element={<Favourites />}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App