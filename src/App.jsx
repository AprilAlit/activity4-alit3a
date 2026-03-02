import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import PriceChecker from './components/PriceChecker';
import ApiPractice from './components/ApiPractice';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/price-checker" element={<PriceChecker />} />
        <Route path="/api-practice" element={<ApiPractice />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
