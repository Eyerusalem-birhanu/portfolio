import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ProjectDetail from './components/ProjectDetail';
import ScrollToTop from './components/ScrollToTop';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home theme={theme} onToggleTheme={toggle} />} />
        <Route
          path="/projects/:slug"
          element={<ProjectDetail theme={theme} onToggleTheme={toggle} />}
        />
        {/* Anything else falls back to the home page */}
        <Route path="*" element={<Home theme={theme} onToggleTheme={toggle} />} />
      </Routes>
    </>
  );
}
