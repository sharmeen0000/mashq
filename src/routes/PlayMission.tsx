import React, { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { missions } from '../data/missions';
import { MissionEngine } from '../engine/missionEngine';
import { SimEvent, Localised } from '../types/mission';
import AppShell from '../components/layout/AppShell';
import PhoneFrame from '../components/layout/PhoneFrame';
import CoachPanel from '../components/mission/CoachPanel';
import SpotlightOverlay from '../components/mission/SpotlightOverlay';
import GhostFinger from '../components/mission/GhostFinger';
import Sheet from '../components/ui/Sheet';
import Button from '../components/ui/Button';
import useVoice from '../hooks/useVoice';

// Simulator placeholders (fully detailed simulators hooked in Phase P5-P7)
import ChatlySimulator from '../simulators/chatly/ChatlySimulator';
import SafeBankSimulator from '../simulators/safebank/SafeBankSimulator';
import ScamLabSimulator from '../simulators/scamlab/ScamLabSimulator';
import MehfilSimulator from '../simulators/mehfil/MehfilSimulator';
import EGovSimulator from '../simulators/egov/EGovSimulator';
import useWakeLock from '../hooks/useWakeLock';
import haptics from '../utils/haptics';

export const PlayMission: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { settings, recordHintUsed, recordStepSupport } = useStore();

  const isUrdu = settings.lang === 'ur';
  const mission = id ? missions[id] : undefined;

  // Stable engine instance for this mission
  const engine = useMemo(() => {
    return new MissionEngine(mission);
  }, [mission]);

  // Reactive view state driven by the engine
  const [stepIndex, setStepIndex] = useState(engine.getStepIndex());
  const [hintLevel, setHintLevel] = useState(engine.getHintLevel());
  const [awaitingRepeat, setAwaitingRepeat] = useState(engine.isAwaitingRepeat());
  const [redirectMessage, setRedirectMessage] = useState<Localised | undefined>(undefined);
  const [activeTrap, setActiveTrap] = useState(engine.getActiveTrap());
  const [trapFeedback, setTrapFeedback] = useState<{ good: boolean; text: string } | null>(null);
  const [ghostActive, setGhostActive] = useState(false);
  const [mobileCoachOpen, setMobileCoachOpen] = useState(false);

  const currentStep = engine.getCurrentStep();
  const { speak, stop: stopVoice, isPlaying, currentSentenceIndex } = useVoice('mission');

  // Keep screen awake while senior is practicing to avoid screen dimming
  useWakeLock(true);

  // Auto-read instruction on step advance if voice is enabled
  React.useEffect(() => {
    if (settings.voiceOn && currentStep) {
      const text = isUrdu ? currentStep.instruction.ur : currentStep.instruction.en;
      speak(text, { utteranceId: currentStep.id });
    }
    return () => {
      stopVoice();
    };
  }, [currentStep, isUrdu, settings.voiceOn, speak, stopVoice]);

  const handleSimulatorEvent = useCallback(
    (evt: SimEvent) => {
      haptics.tap();
      setRedirectMessage(undefined);
      const res = engine.handleEvent(evt);

      if (res.type === 'completed') {
        haptics.success();
        navigate(`/done/${mission?.id}`);
        return;
      }

      if (res.type === 'advance') {
        haptics.success();
        setStepIndex(engine.getStepIndex());
        setHintLevel(engine.getHintLevel());
        setAwaitingRepeat(engine.isAwaitingRepeat());
        setGhostActive(false);
      } else if (res.type === 'redirect') {
        setRedirectMessage(res.message);
      } else if (res.type === 'trapTriggered') {
        haptics.warning();
        setActiveTrap(res.trap || null);
        setMobileCoachOpen(true); // Open sheet on mobile for safety moments
      }
    },
    [engine, mission?.id, navigate]
  );

  const handleRequestHint = useCallback(() => {
    const nextLevel = engine.requestHint();
    setHintLevel(nextLevel);
    setAwaitingRepeat(engine.isAwaitingRepeat());

    if (mission && currentStep) {
      recordHintUsed(mission.id, nextLevel as 1 | 2 | 3);
      recordStepSupport(mission.id, currentStep.id);
    }

    if (nextLevel === 3) {
      setGhostActive(true);
    }
  }, [engine, mission, currentStep, recordHintUsed, recordStepSupport]);

  const handleRestartStep = useCallback(() => {
    engine.restartStep();
    setHintLevel(0);
    setAwaitingRepeat(false);
    setGhostActive(false);
    setRedirectMessage(undefined);
    setActiveTrap(null);
    setTrapFeedback(null);
  }, [engine]);

  const handleExitMission = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleSelectTrapChoice = useCallback(
    (choiceId: string) => {
      if (!activeTrap) return;
      const res = engine.handleTrapChoice(activeTrap.id, choiceId);
      const feedbackText = isUrdu ? res.feedback.ur : res.feedback.en;
      setTrapFeedback({ good: res.good, text: feedbackText });

      if (res.good) {
        setTimeout(() => {
          setActiveTrap(null);
          setTrapFeedback(null);
          if (res.advance) {
            setStepIndex(engine.getStepIndex());
            setHintLevel(0);
          } else {
            navigate(`/done/${mission?.id}`);
          }
        }, 1200);
      }
    },
    [activeTrap, engine, isUrdu, mission?.id, navigate]
  );

  if (!mission || !currentStep) {
    return (
      <AppShell lang={settings.lang}>
        <div className="p-8 text-center">
          <p>Mission completed or not found.</p>
          <Button variant="primary" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
      </AppShell>
    );
  }

  // Render appropriate simulator
  const renderSimulator = () => {
    switch (mission.simulator) {
      case 'chatly':
        return (
          <ChatlySimulator
            currentStep={currentStep}
            onEvent={handleSimulatorEvent}
            lang={settings.lang}
          />
        );
      case 'safebank':
        return (
          <SafeBankSimulator
            currentStep={currentStep}
            onEvent={handleSimulatorEvent}
            lang={settings.lang}
          />
        );
      case 'scamlab':
        return (
          <ScamLabSimulator
            currentStep={currentStep}
            onEvent={handleSimulatorEvent}
            lang={settings.lang}
          />
        );
      case 'mehfil':
        return (
          <MehfilSimulator
            currentStep={currentStep}
            onEvent={handleSimulatorEvent}
            lang={settings.lang}
          />
        );
      case 'egov':
        return (
          <EGovSimulator
            currentStep={currentStep}
            onEvent={handleSimulatorEvent}
            lang={settings.lang}
          />
        );
      default:
        return (
          <div className="p-8 text-center text-text-muted">
            Simulator {mission.simulator}
          </div>
        );
    }
  };

  return (
    <AppShell
      lang={settings.lang}
      onRestartStep={handleRestartStep}
      onExitMission={handleExitMission}
    >
      {/* Overlays for Hint Ladder */}
      <SpotlightOverlay targetId={currentStep.target} active={hintLevel >= 2} />
      <GhostFinger
        targetId={currentStep.target}
        active={ghostActive}
        lang={settings.lang}
        onDemoComplete={() => setGhostActive(false)}
      />

      {/* Main Workspace Layout (Responsive Desktop vs Mobile) */}
      <div className="flex-1 max-w-[1240px] w-full mx-auto p-2 sm:p-4 md:p-6 flex flex-col md:flex-row items-center md:items-start justify-center gap-6">
        {/* Left Viewport: Simulated Phone (390 px) */}
        <div className="w-full max-w-[410px] flex-shrink-0 flex justify-center">
          <PhoneFrame>{renderSimulator()}</PhoneFrame>
        </div>

        {/* Right Viewport: Coach Guidance Panel (Desktop >= 900px) */}
        <div className="hidden md:block w-full max-w-[440px] sticky top-24">
          <CoachPanel
            step={currentStep}
            stepIndex={stepIndex}
            totalSteps={mission.steps.length}
            hintLevel={hintLevel}
            awaitingRepeat={awaitingRepeat}
            redirectMessage={redirectMessage}
            activeTrap={activeTrap}
            lang={settings.lang}
            onRequestHint={handleRequestHint}
            onRestartStep={handleRestartStep}
            onSelectTrapChoice={handleSelectTrapChoice}
            trapFeedback={trapFeedback}
            onSpeak={(text) => speak(text)}
            currentSentenceIndex={currentSentenceIndex}
            isPlayingVoice={isPlaying}
          />
        </div>

        {/* Mobile Sticky Coach Trigger Bar (< 900px) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface/95 backdrop-blur border-t-2 border-border p-3 flex items-center justify-between gap-3 shadow-3">
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-accent-500 uppercase block">
              {isUrdu ? `مرحلہ ${stepIndex + 1}` : `Step ${stepIndex + 1}`}
            </span>
            <p className="font-bold text-sm text-text truncate">
              {isUrdu ? currentStep.instruction.ur : currentStep.instruction.en}
            </p>
          </div>
          <Button
            variant="secondary"
            size="normal"
            onClick={() => setMobileCoachOpen(true)}
            className="flex-shrink-0"
          >
            {isUrdu ? 'کوچ دیکھیں' : 'Coach Guidance'}
          </Button>
        </div>

        {/* Mobile Coach Guidance Sheet */}
        <Sheet
          isOpen={mobileCoachOpen}
          onClose={() => setMobileCoachOpen(false)}
          title={isUrdu ? 'مشق کا رہنما' : 'Practice Coach'}
        >
          <CoachPanel
            step={currentStep}
            stepIndex={stepIndex}
            totalSteps={mission.steps.length}
            hintLevel={hintLevel}
            awaitingRepeat={awaitingRepeat}
            redirectMessage={redirectMessage}
            activeTrap={activeTrap}
            lang={settings.lang}
            onRequestHint={handleRequestHint}
            onRestartStep={handleRestartStep}
            onSelectTrapChoice={handleSelectTrapChoice}
            trapFeedback={trapFeedback}
            onSpeak={(text) => speak(text)}
            currentSentenceIndex={currentSentenceIndex}
            isPlayingVoice={isPlaying}
          />
        </Sheet>
      </div>
    </AppShell>
  );
};

export default PlayMission;

