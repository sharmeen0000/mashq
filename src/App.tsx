import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import KitchenSink from './routes/KitchenSink';

const HomePlaceholder: React.FC = () => (
  <main className="p-6 max-w-xl mx-auto space-y-4">
    <h1 className="text-3xl font-bold text-primary-700">Mashq (مشق)</h1>
    <p className="text-text-muted">Practise first. Tap with confidence.</p>
    <div className="pt-4">
      <Link to="/kitchen-sink" className="btn-primary inline-flex">
        Explore Design System Kitchen Sink
      </Link>
    </div>
  </main>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePlaceholder />} />
        <Route path="/kitchen-sink" element={<KitchenSink />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
