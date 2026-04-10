import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Home from './pages/home';
import Education from './pages/Education';
<<<<<<< HEAD
import Project from './pages/Project';
import ProjectDetail from './pages/ProjectDetail';
=======
import Project from './pages/Project'; 
import ProjectDetail from './pgit ages/ProjectDetail';
>>>>>>> aadacff (Complete portfolio project with project details and blog pages)
import BlogDetail from './pages/BlogDetail';
import Header from './pages/nav/header.jsx';

import './App.css';

function AppContent() {
  const location = useLocation();
  const hideHeader = location.pathname.startsWith("/projects/") || location.pathname.startsWith("/blog/");

  return (
    <div className="App">
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
       <Route path="/projects" element={<Project />} />
       <Route path="/projects/:id" element={<ProjectDetail />} />
       <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
} export default App;

