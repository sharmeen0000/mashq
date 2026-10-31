import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import { missions } from '../data/missions';
import AppShell from '../components/layout/AppShell';
import WorryCard from '../components/mission/WorryCard';
import ConfidenceCheck from '../components/mission/ConfidenceCheck';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import { Clock, Play, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export const MissionIntro: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { settings, progress, recordConfidenceBefore } = useStore();

  const isUrdu = settings.lang === 'ur';
  const mission = id ? missions[id] : undefined;

  const [confidence, setConfidence] = useState<1 | 2 | 3 | 4 | 5>(
    progress[id || '']?.confidenceBefore || 2
  );

  if (!mission) {
    return (
      <AppShell lang={settings.lang}>
        <div className="max-w-[var(--content-max)] mx-auto p-6 text-center space-y-4">
          <h1 className="text-2xl font-bold">Mission not found</h1>
          <Link to="/" className="btn-primary inline-flex">
            Return Home
          </Link>
        </div>
      </AppShell>
    );
  }

  const handleStart = () => {
    recordConfidenceBefore(mission.id, confidence);
    navigate(`/play/${mission.id}`);
  };

  const title = isUrdu ? mission.title.ur : mission.title.en;
  const benefit = isUrdu ? mission.benefit.ur : mission.benefit.en;

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-6">
        {/* Top Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text transition-colors"
          >
            {isUrdu ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{t('common.home')}</span>
          </Link>
        </div>

        {/* Mission Header */}
        <header className="space-y-3 text-start">
          <div className="flex items-center gap-2">
            <Badge variant="primary">{mission.simulator}</Badge>
            <span className="text-xs font-semibold text-text-muted flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{t('home.estMinutes', { min: mission.minutes })}</span>
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text leading-tight font-urdu">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            {benefit}
          </p>
        </header>

        {/* Worry Card (Reassure before starting) */}
        <WorryCard worry={settings.worry || 'breaking'} lang={settings.lang} />

        {/* Pre-Confidence Check (Rung 2/3 of Mashq ladder) */}
        <Card variant="default" className="p-5 sm:p-6">
          <ConfidenceCheck
            value={confidence}
            onChange={(val) => setConfidence(val)}
            lang={settings.lang}
            title={
              isUrdu
                ? 'مشق شروع کرنے سے پہلے، آپ کو کیسا محسوس ہو رہا ہے؟'
                : 'Before we start, how comfortable do you feel with this?'
            }
          />
        </Card>

        {/* Skills Covered */}
        <Card variant="subtle" className="p-4 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
            {isUrdu ? 'آپ کیا مشق کریں گے:' : 'What you will practise:'}
          </span>
          <div className="flex flex-wrap gap-2">
            {mission.skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-pill bg-surface border border-border text-text"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </Card>

        {/* Big Start Button */}
        <div className="pt-2">
          <Button
            variant="primary"
            fullWidth
            size="large"
            onClick={handleStart}
            className="text-xl shadow-2"
          >
            <Play className="w-6 h-6 fill-current" />
            <span>{isUrdu ? 'مشق شروع کریں' : 'Start Practice Session'}</span>
          </Button>
        </div>
      </div>
    </AppShell>
  );
};

export default MissionIntro;

