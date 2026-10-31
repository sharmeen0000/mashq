import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import i18n from './i18n';
import Welcome from './routes/Welcome';
import Home from './routes/Home';
import Paths from './routes/Paths';
import Settings from './routes/Settings';
import About from './routes/About';
import KitchenSink from './routes/KitchenSink';

const RootRedirect: React.FC = () => {
  const { settings } = useStore();
  if (!settings.onboarded) {
    return <Navigate to="/welcome" replace />;
  }
  return <Home />;
};

const App: React.FC = () => {
  const { settings } = useStore();

  // Keep HTML attributes in sync with stored user settings on boot
  useEffect(() => {
    i18n.changeLanguage(settings.lang);
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-text-size', settings.textSize);
    document.documentElement.setAttribute('data-contrast', settings.contrast);
  }, [settings.lang, settings.textSize, settings.contrast]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/paths" element={<Paths />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/about" element={<About />} />
        <Route path="/kitchen-sink" element={<KitchenSink />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
