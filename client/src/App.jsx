import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import LandingPage from './components/LandingPage/LandingPage';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Preloader from './components/common/Preloader';
import './index.css';

const AllProjects = lazy(() => import('./pages/AllProjects'));

const ReloadToLanding = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const navEntry = performance.getEntriesByType?.('navigation')?.[0];
    const isReload =
      navEntry?.type === 'reload' ||
      (typeof performance !== 'undefined' && performance.navigation?.type === 1);

    if (isReload && location.pathname !== '/') {
      navigate('/', { replace: true });
    }
    // Run only once per full browser load/reload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};

const App = () => {
  return (
    <Router>
      <ReloadToLanding />
      <Preloader />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/portfolio" element={<Home />} />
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
