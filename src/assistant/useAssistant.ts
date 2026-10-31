import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { AssistantMessage, AssistantContext } from '../types/assistant';
import { LocalProvider } from './LocalProvider';
import { missions } from '../data/missions';

const provider = new LocalProvider();

export function useAssistant() {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings, progress, player } = useStore();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [proactiveNotification, setProactiveNotification] = useState<string | null>(null);

  const lastProactiveTime = useRef<number>(0);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const isUrdu = settings.lang === 'ur';

  // Build current context
  const currentMission = player.missionId ? missions[player.missionId] : undefined;
  const currentStep = currentMission && player.stepIndex !== undefined
    ? currentMission.steps[player.stepIndex]
    : undefined;

  const getContext = useCallback((): AssistantContext => {
    return {
      route: location.pathname,
      lang: settings.lang,
      missionId: player.missionId,
      stepIndex: player.stepIndex,
      totalSteps: currentMission?.steps.length,
      stepTitle: currentStep?.title,
      instruction: currentStep?.instruction,
      why: currentStep?.why,
      nudge: currentStep?.nudge,
      hintLevel: player.hintLevel,
      learnerName: settings.name || undefined,
      completedMissionsCount: Object.values(progress).filter((p) => p.status === 'comfortable').length,
    };
  }, [location.pathname, settings.lang, settings.name, player.missionId, player.stepIndex, player.hintLevel, currentMission, currentStep, progress]);

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          text: isUrdu
            ? 'السلام علیکم! میں آپ کا ساتھی ہوں۔ کوئی جلدی نہیں۔ آپ مجھ سے کسی بھی مرحلے یا لفظ کے بارے میں پوچھ سکتی ہیں۔'
            : "Hello! I am Saathi, your companion. I'm right here with you. Ask me to explain a step, clarify a tech word, or give a gentle hint.",
          timestamp: Date.now(),
          source: 'local_guide',
          chips: [
            { label: { en: 'What do I do?', ur: 'اب کیا کرنا ہے؟' }, query: 'What do I do on this step?' },
            { label: { en: 'What is OTP?', ur: 'او ٹی پی کیا ہے؟' }, query: 'What is OTP?' },
            { label: { en: 'Give me a hint', ur: 'مجھے اشارہ دیں' }, query: 'Give me a hint' },
          ],
        },
      ]);
    }
  }, [isUrdu, messages.length]);

  // Handle global shortcut 'mashq:shortcut-saathi'
  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener('mashq:shortcut-saathi', handleToggle);
    return () => window.removeEventListener('mashq:shortcut-saathi', handleToggle);
  }, []);

  // Proactive Timing: Idle >= 25s on a mission step
  useEffect(() => {
    if (!location.pathname.startsWith('/play/') || !currentStep) return;

    if (idleTimer.current) clearTimeout(idleTimer.current);

    idleTimer.current = setTimeout(() => {
      const now = Date.now();
      if (now - lastProactiveTime.current > 60000) {
        lastProactiveTime.current = now;
        const promptText = isUrdu
          ? 'کیا آپ کو اس مرحلے پر تھوڑی سی مدد یا اشارہ چاہیے؟'
          : 'Taking your time? Would you like a small hint for this step?';

        setProactiveNotification(promptText);
        setMessages((prev) => [
          ...prev,
          {
            id: `proactive-${now}`,
            role: 'assistant',
            text: promptText,
            timestamp: now,
            source: 'local_guide',
            chips: [
              { label: { en: 'Yes, give me a hint', ur: 'ہاں، اشارہ دیں' }, query: 'Give me a hint' },
              { label: { en: 'Explain the step', ur: 'مرحلہ سمجھائیں' }, query: 'What do I do on this step?' },
            ],
          },
        ]);
      }
    }, 25000);

    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [location.pathname, player.stepIndex, currentStep, isUrdu]);

  const sendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: userText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setProactiveNotification(null);

    try {
      const context = getContext();
      const reply = await provider.reply(userText, context);

      const assistantMsg: AssistantMessage = {
        id: `asst-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        timestamp: Date.now(),
        source: reply.source,
        chips: reply.chips,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Execute any direct actions
      if (reply.actions) {
        for (const act of reply.actions) {
          if (act.type === 'navigate' && act.target) {
            navigate(act.target);
            setIsOpen(false);
          } else if (act.type === 'hint') {
            window.dispatchEvent(new CustomEvent('mashq:shortcut-hint'));
          } else if (act.type === 'read_again') {
            window.dispatchEvent(new CustomEvent('mashq:shortcut-repeat'));
          }
        }
      }
    } finally {
      setIsTyping(false);
    }
  };

  return {
    isOpen,
    setIsOpen,
    messages,
    isTyping,
    sendMessage,
    proactiveNotification,
    clearProactiveNotification: () => setProactiveNotification(null),
    currentContext: getContext(),
  };
}
