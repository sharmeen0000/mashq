import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { missions } from '../data/missions';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ConfidenceCheck from '../components/mission/ConfidenceCheck';
import TeachBack from '../components/mission/TeachBack';
import { shareContent } from '../utils/share';
import haptics from '../utils/haptics';
import {
  Award,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Share2,
} from 'lucide-react';

export const MissionDone: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { settings, progress, recordConfidenceAfter, completeMission } = useStore();

  const isUrdu = settings.lang === 'ur';
  const mission = id ? missions[id] : undefined;

  const currentProg = id ? progress[id] : undefined;
  const initialAfter = currentProg?.confidenceAfter || 4;

  const [afterConfidence, setAfterConfidence] = useState<1 | 2 | 3 | 4 | 5>(initialAfter);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const handleShareWithFamily = async () => {
    haptics.tap();
    const res = await shareContent({
      title: isUrdu ? 'مشق — کامیابی کا شیئر' : 'Mashq — Practice Achievement',
      text: isUrdu
        ? `میں نے ابھی مشق ایپ پر "${mission?.title.ur}" کی محفوظ پریکٹس مکمل کر لی ہے!`
        : `I just successfully practiced "${mission?.title.en}" on Mashq!`,
      url: window.location.origin + `/circle?completed=${mission?.id}`,
    });
    if (res.shared) {
      haptics.success();
      setShareFeedback(
        res.method === 'native'
          ? isUrdu
            ? 'اہل خانہ کو بھیج دیا گیا!'
            : 'Shared with family!'
          : isUrdu
          ? 'پیغام کاپی ہو گیا! واٹس ایپ پر پیسٹ کر سکتے ہیں۔'
          : 'Copied link! You can paste in Chatly or WhatsApp.'
      );
    }
  };

  if (!mission) {
    return (
      <AppShell lang={settings.lang}>
        <div className="p-8 text-center space-y-4">
          <p>Mission not found.</p>
          <Link to="/" className="btn-primary inline-flex">
            Go Home
          </Link>
        </div>
      </AppShell>
    );
  }

  const handleConfidenceSubmit = (val: 1 | 2 | 3 | 4 | 5) => {
    setAfterConfidence(val);
    recordConfidenceAfter(mission.id, val);
    completeMission(mission.id);
  };

  const beforeVal = currentProg?.confidenceBefore || 2;
  const faces = ['', '😟', '🙁', '😐', '🙂', '😄'];

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-8">
        {/* Celebration Header */}
        <header className="text-center space-y-3 pt-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-success flex items-center justify-center shadow-2">
            <Award className="w-10 h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text font-urdu">
            {isUrdu ? 'بہت خوب! مشق مکمل ہو گئی' : 'Well Done! Practice Completed'}
          </h1>
          <p className="text-base sm:text-lg text-text-muted">
            {isUrdu
              ? 'آپ نے یہ تمام مراحل خود کر کے دیکھے۔'
              : 'You completed every action with your own hands. That builds real muscle memory.'}
          </p>
        </header>

        {/* Post-Practice Confidence Check & Comparison */}
        <Card variant="default" className="p-5 sm:p-6 space-y-5">
          <ConfidenceCheck
            value={afterConfidence}
            onChange={handleConfidenceSubmit}
            lang={settings.lang}
            title={
              isUrdu
                ? 'اب مشق کرنے کے بعد، آپ کا اعتماد کیسا ہے؟'
                : 'Now after practising, how confident do you feel?'
            }
          />

          {/* Visual Confidence Journey (Before -> After) */}
          <div className="p-4 rounded-xl bg-surface-alt border border-border flex items-center justify-around text-center">
            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-text-muted block">
                {isUrdu ? 'مشق سے پہلے' : 'Before'}
              </span>
              <span className="text-3xl" role="img" aria-hidden="true">
                {faces[beforeVal]}
              </span>
            </div>

            <div className="text-primary-700 font-bold text-xl flex items-center gap-1">
              <span>➔</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-success block">
                {isUrdu ? 'مشق کے بعد' : 'After'}
              </span>
              <span className="text-3xl" role="img" aria-hidden="true">
                {faces[afterConfidence]}
              </span>
            </div>
          </div>
        </Card>

        {/* 3 Key Takeaways (Recap) */}
        <section aria-labelledby="takeaways-heading" className="space-y-3">
          <h2 id="takeaways-heading" className="text-xl font-bold text-text">
            {isUrdu ? '3 اہم باتیں یاد رکھنے کے لیے' : '3 Key Takeaways to Remember'}
          </h2>

          <div className="space-y-2.5">
            {mission.recap.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-surface border-2 border-border flex items-start gap-3 shadow-1"
              >
                <div className="p-1 rounded-full bg-primary-100 text-primary-700 mt-0.5 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="text-base font-semibold text-text leading-relaxed">
                  {isUrdu ? item.ur : item.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Teach-Back Module (Rung 5 of Mashq Ladder) */}
        <TeachBack teachBack={mission.teachBack} lang={settings.lang} />

        {/* Navigation & Action Buttons */}
        <div className="pt-2 space-y-3">
          {shareFeedback && (
            <div className="p-3 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 rounded-xl font-bold text-center animate-in fade-in">
              {shareFeedback}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="primary"
              fullWidth
              size="large"
              onClick={() => navigate('/')}
              className="text-lg"
            >
              <span>{isUrdu ? 'مرکزی صفحے پر جائیں' : 'Back to Home'}</span>
              {isUrdu ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </Button>

            <Button
              variant="secondary"
              fullWidth
              size="large"
              onClick={handleShareWithFamily}
              className="text-lg flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              <span>{isUrdu ? 'اہل خانہ کو شیئر کریں' : 'Share with Family'}</span>
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default MissionDone;
