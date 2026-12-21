import React from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes as RouterRoutes,
} from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import NovaRobotPage from './pages/NovaRobotPage';
import RagEssayForgePage from './pages/RagEssayForgePage';
import FacialRecognitionPage from './pages/FacialRecognitionPage';
import NasCaseStudyPage from './pages/NasCaseStudyPage';
import NebulaStorePage from './pages/NebulaStorePage';
import NotFound from './pages/NotFound';

function Routes() {
  const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <RouterRoutes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/nova-sm3" element={<NovaRobotPage />} />
        <Route path="/projects/rag-essay-forge" element={<RagEssayForgePage />} />
        <Route path="/projects/facial-recognition-v3" element={<FacialRecognitionPage />} />
        <Route path="/projects/raspberry-pi-nas" element={<NasCaseStudyPage />} />
        <Route path="/projects/nebula-app-store" element={<NebulaStorePage />} />

        {/* Preserve old legacy URLs */}
        <Route
          path="/homepage-technical-portfolio-showcase"
          element={<Navigate to="/" replace />}
        />
        <Route
          path="/project-deep-dive-raspberry-pi-nas-case-study"
          element={<Navigate to="/projects/raspberry-pi-nas" replace />}
        />
        <Route path="/interactive-skills-matrix" element={<Navigate to="/" replace />} />
        <Route path="/technical-knowledge-hub" element={<Navigate to="/" replace />} />

        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
    </BrowserRouter>
  );
}

export default Routes;
