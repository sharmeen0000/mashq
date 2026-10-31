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
import MissionIntro from './routes/MissionIntro';
import PlayMission from './routes/PlayMission';
import MissionDone from './routes/MissionDone';
import Progress from './routes/Progress';
import Circle from './routes/Circle';
import Stuck from './routes/Stuck';
import Glossary from './routes/Glossary';
import CheatCards from './routes/CheatCards';

const RootRedirect: React.FC = () => {
  const { settings } = useStore();
  if (!settings.onboarded) {
    return <Navigate to="/welcome" replace />;
  }
  return <Home />;
};

const App: React.FC = () => {
  const { settings } = useStore();

  useEffect(() => {
    i18n.changeLanguage(settings.lang);
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-text-size', settings.textSize);
    document.documentElement.setAttribute('data-contrast', settings.contrast);
    document.documentElement.setAttribute('data-theme', settings.theme || 'day');
    document.documentElement.setAttribute('data-senior-mode', String(!!settings.seniorMode));
    document.documentElement.setAttribute('data-left-handed', String(!!settings.leftHanded));
  }, [settings.lang, settings.textSize, settings.contrast, settings.theme, settings.seniorMode, settings.leftHanded]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/paths" element={<Paths />} />
        <Route path="/mission/:id" element={<MissionIntro />} />
        <Route path="/play/:id" element={<PlayMission />} />
        <Route path="/done/:id" element={<MissionDone />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/circle" element={<Circle />} />
        <Route path="/stuck" element={<Stuck />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/cards" element={<CheatCards />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/about" element={<About />} />
        <Route path="/kitchen-sink" element={<KitchenSink />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
