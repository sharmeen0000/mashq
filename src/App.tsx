import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const HomePlaceholder: React.FC = () => (
  <main className="p-6 max-w-xl mx-auto space-y-4">
    <h1 className="text-3xl font-bold text-primary-700">Mashq (مشق)</h1>
    <p className="text-text-muted">Practise first. Tap with confidence.</p>
    <div className="pt-4">
      <Link to="/kitchen-sink" className="btn-primary inline-flex">
        Go to Kitchen Sink
      </Link>
    </div>
  </main>
);

const KitchenSinkPlaceholder: React.FC = () => (
  <main className="p-6 max-w-xl mx-auto space-y-4">
    <h1 className="text-2xl font-bold">Kitchen Sink</h1>
    <p>Design system verification placeholder.</p>
    <Link to="/" className="btn-secondary inline-flex">
      Back to Home
    </Link>
  </main>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePlaceholder />} />
        <Route path="/kitchen-sink" element={<KitchenSinkPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

