import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Preloader from './components/common/Preloader';
import './index.css';

const AllProjects = lazy(() => import('./pages/AllProjects'));

const App = () => {
  return (
    <Router>
      <Preloader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
        <Route path="/projects" element={
          <Suspense fallback={<div style={{minHeight:'100vh',background:'#05070e'}} />}>
            <AllProjects />
          </Suspense>
        } />
        <Route path="/all-projects" element={
          <Suspense fallback={<div style={{minHeight:'100vh',background:'#05070e'}} />}>
            <AllProjects />
          </Suspense>
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
