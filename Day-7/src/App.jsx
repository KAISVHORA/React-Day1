
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import MainLayout from './layouts/MainLayout';
import ProductDetailsPage from './pages/ProductDetailsPage';
import NotFoundPage from './pages/NotFoundPage';
// import ProductCard from './component/ProductCard';

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path='/home' element={<Navigate to="/" replace/>}/>
          <Route index element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />}  />
          <Route path='/products/:productId' element={<ProductDetailsPage/>}/>
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
