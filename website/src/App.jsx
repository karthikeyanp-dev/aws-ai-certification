import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { ModulePage } from './pages/ModulePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { useProgress } from './hooks/useProgress';

function App() {
  const progress = useProgress();

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout progress={progress} />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/module/:id" element={<ModulePage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
