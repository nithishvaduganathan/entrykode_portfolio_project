import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react';

import Home from './pages/home';
import Education from './pages/Education';
import Header from './pages/nav/header';
import Contect from './pages/contect';  
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="App">
        <Header /> {/* stays always visible */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contect" element={<Contect />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;