import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Pages
import LoadingSpinner from './components/LoadingSpinner'; // We'll create a simple one or just use null
const Landing = React.lazy(() => import('./pages/Landing'));
const Reveal = React.lazy(() => import('./pages/Reveal'));
const Appreciation = React.lazy(() => import('./pages/Appreciation'));
const Highlights = React.lazy(() => import('./pages/Highlights'));
const Final = React.lazy(() => import('./pages/Final'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <React.Suspense fallback={<LoadingSpinner />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/reveal" element={<Reveal />} />
          <Route path="/appreciation" element={<Appreciation />} />
          <Route path="/highlights" element={<Highlights />} />
          <Route path="/final" element={<Final />} />
        </Routes>
      </AnimatePresence>
    </React.Suspense>
  );
}

import FloatingHearts from './components/FloatingHearts';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen text-white font-sans selection:bg-accent-rose selection:text-wine overflow-hidden">
        <FloatingHearts />
        <div className="relative z-10">
          <AnimatedRoutes />
        </div>
      </div>
    </Router>
  );
}

export default App;
