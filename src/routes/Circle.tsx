import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { decodeShareCard, ShareCardPayload, StuckCardPayload } from '../utils/shareCard';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import TogetherSuggestion from '../components/family/TogetherSuggestion';
import {
  HeartHandshake,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const Circle: React.FC = () => {
  const [searchParams] = useSearchParams();
  const rawParam = searchParams.get('c') || '';

  const decodedResult = useMemo(() => {
    if (!rawParam) return null;
    return decodeShareCard(rawParam);
  }, [rawParam]);

  // Demo fallback if no parameter is provided
  const demoSharePayload: ShareCardPayload = {
    v: 1,
    name: 'Mrs. Nasreen',
    lang: 'en',
    date: '31 Oct 2026',
    m: [
      { id: 'chatly-join-call', b: 2, a: 5, s: ['unmute-mic'], d: 'Today' },
      { id: 'bank-send-money', b: 1, a: 4, s: [], d: 'Today' },
      { id: 'scam-spot', b: 2, a: 4, s: ['prize-claim'], d: 'Today' },
    ],
  };

  const isDemo = !rawParam || (decodedResult && !decodedResult.success);
  const data = decodedResult && decodedResult.success ? decodedResult.data : demoSharePayload;

  const isStuckCard = data.v === 1 && 't' in data && data.t === 'stuck';
  const stuckData = isStuckCard ? (data as StuckCardPayload) : null;
  const progressData = !isStuckCard ? (data as ShareCardPayload) : null;

  return (
    <AppShell lang={progressData?.lang || 'en'}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12 w-full">
      {/* Demo Notice Banner if opened directly */}
      {isDemo && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Family Helper Demo View:</strong> Showing sample rehearsal data for{' '}
              <strong>Mrs. Nasreen</strong>. When a learner taps "Share Card", their real progress appears here.
            </span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold tracking-wide uppercase">
            <HeartHandshake className="w-4 h-4" />
            <span>Family Circle · Mashq</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isStuckCard
              ? `${stuckData?.name || 'Your family member'} asked for guidance`
              : `Celebrate ${progressData?.name || 'your loved one'}'s Digital Steps!`}
          </h1>

          <p className="text-indigo-100 text-sm max-w-lg leading-relaxed">
            {isStuckCard
              ? 'They tried on their own first and got stuck on a specific step. Here is what they experienced so you can help calmly without grabbing the phone.'
              : 'They are practising everyday digital tasks safely in Mashq. Here is where their confidence grew and how you can support them without taking over.'}
          </p>
        </div>
      </div>

      {/* Case 1: Stuck Card */}
      {isStuckCard && stuckData && (
        <div className="space-y-4">
          <Card className="border-2 border-amber-200 bg-amber-50/50 p-5 rounded-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 text-lg">
                  {stuckData.name} got stuck on {stuckData.app}
                </h3>
                <p className="text-xs text-neutral-600">{stuckData.date}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-amber-100 space-y-2 text-sm">
              <div>
                <span className="font-semibold text-neutral-500 text-xs uppercase tracking-wider">
                  Where they were:
                </span>
                <p className="font-medium text-neutral-900 mt-0.5">{stuckData.step}</p>
              </div>
              {stuckData.note && (
                <div className="pt-2 border-t border-neutral-100">
                  <span className="font-semibold text-neutral-500 text-xs uppercase tracking-wider">
                    Their own words:
                  </span>
                  <p className="italic text-neutral-800 mt-0.5 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                    "{stuckData.note}"
                  </p>
                </div>
              )}
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs space-y-1.5 text-emerald-900">
              <p className="font-bold text-sm text-emerald-950 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-emerald-600" />
                How to respond with empathy:
              </p>
              <p>
                1. <strong>Validate:</strong> Say: "Good job stopping and asking! That screen confuses lots of people."
              </p>
              <p>
                2. <strong>Guide with voice only:</strong> Don't touch their phone. Tell them which icon to look for.
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Case 2: Progress Card */}
      {!isStuckCard && progressData && (
        <div className="space-y-6">
          {/* Mission Progress List */}
          <div className="space-y-3">
            <h2 className="font-bold text-neutral-900 text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-600" />
              <span>Practised Tasks</span>
            </h2>

            {progressData.m.length === 0 ? (
              <Card className="p-5 text-center text-neutral-500 text-sm">
                No missions completed yet. Check back once they practise!
              </Card>
            ) : (
              progressData.m.map((item, idx) => {
                const missionTitle =
                  item.id === 'chatly-join-call'
                    ? 'Join a Video Call (Chatly)'
                    : item.id === 'bank-send-money'
                      ? 'Safe Bank Transfer & OTP Trap'
                      : item.id === 'scam-spot'
                        ? 'Spotting Red Flags & Fraud SMS'
                        : item.id;

                const gain = item.a && item.b ? item.a - item.b : null;

                return (
                  <Card key={idx} className="p-4 sm:p-5 border border-neutral-200 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-neutral-900 text-base">{missionTitle}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-neutral-500">Confidence:</span>
                          <span className="text-xs font-semibold bg-neutral-100 px-2 py-0.5 rounded text-neutral-700">
                            Started: {item.b ?? '—'}/5
                          </span>
                          <ArrowRight className="w-3 h-3 text-neutral-400" />
                          <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                            Now: {item.a ?? '—'}/5
                          </span>
                          {gain !== null && gain > 0 && (
                            <Badge variant="success">
                              +{gain} pts
                            </Badge>
                          )}
                        </div>
                      </div>

                      <Badge variant="primary">
                        {item.d || 'Practised'}
                      </Badge>
                    </div>

                    {/* Together Suggestion based on this mission */}
                    <div className="pt-2">
                      <TogetherSuggestion
                        missionId={item.id}
                        learnerName={progressData.name}
                        lang={progressData.lang}
                      />
                    </div>
                  </Card>
                );
              })
            )}
          </div>

          {/* Golden Rules for Family Helpers */}
          <Card className="bg-neutral-50 border border-neutral-200 p-5 rounded-2xl space-y-3">
            <h3 className="font-bold text-neutral-900 text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary-600" />
              <span>3 Golden Rules for Family Tech Helpers</span>
            </h3>
            <ul className="text-sm text-neutral-700 space-y-2.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Never grab the phone:</strong> Grabbing the screen resets their confidence. Point with your finger near the screen or describe the icon.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Count to 10 silently:</strong> Older adults take a few seconds to visually scan menus. Give them time before speaking.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Celebrate the attempt:</strong> When they say "Did I break it?", reassure them: "No, you just pressed Back. You can't break this."
                </span>
              </li>
            </ul>
          </Card>

          <div className="text-center pt-2">
            <Link to="/">
              <Button variant="secondary" size="normal">
                Try Mashq Practice Studio Yourself
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  </AppShell>
  );
};

export default Circle;
