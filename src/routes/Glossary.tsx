import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import { glossaryTerms } from '../data/glossary';
import { BookOpen, Search, Lightbulb, Volume2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useVoice } from '../hooks/useVoice';

export const Glossary: React.FC = () => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const [search, setSearch] = useState('');
  const { speak, isPlaying, stop } = useVoice();
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);

  const filteredTerms = glossaryTerms.filter((term) => {
    const q = search.toLowerCase();
    return (
      term.term.en.toLowerCase().includes(q) ||
      term.term.ur.includes(q) ||
      term.definition.en.toLowerCase().includes(q) ||
      term.definition.ur.includes(q)
    );
  });

  const handleSpeak = (id: string, text: string) => {
    if (activeSpeakingId === id && isPlaying) {
      stop();
      setActiveSpeakingId(null);
    } else {
      setActiveSpeakingId(id);
      speak(text);
    }
  };

  return (
    <AppShell lang={isUrdu ? 'ur' : 'en'}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12 w-full">
        {/* Banner */}
        <div className="bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-200 text-xs font-semibold uppercase tracking-wide">
              <BookOpen className="w-4 h-4" />
              <span>{isUrdu ? 'آسان لغت · مشق' : 'Jargon Buster · Mashq'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isUrdu ? 'تکنیکی الفاظ کی آسان لغت' : 'Plain Language Digital Glossary'}
            </h1>

            <p className="text-amber-100 text-sm max-w-md leading-relaxed">
              {isUrdu
                ? 'مشکل انگریزی الفاظ سے نہ گھبرائیں۔ یہاں ہر لفظ کی مثال روزمرہ زندگی سے دی گئی ہے تاکہ آپ فخر سے سمجھ سکیں۔'
                : 'Zero tech jargon. Every term is explained using everyday analogies so you understand the "why" with total peace of mind.'}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isUrdu
                ? 'تلاش کریں (مثلاً او ٹی پی، کیمرہ، لنک)...'
                : 'Search words (e.g. OTP, Link, Browser)...'
            }
            className="w-full pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 rounded-2xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white text-sm"
          />
        </div>

        {/* Term Cards */}
        <div className="space-y-4">
          {filteredTerms.length === 0 ? (
            <div className="text-center py-8 text-neutral-500 text-sm">
              {isUrdu ? 'کوئی لفظ نہیں ملا۔' : 'No matching terms found.'}
            </div>
          ) : (
            filteredTerms.map((t) => {
              const termTitle = isUrdu ? t.term.ur : t.term.en;
              const termAnalogy = isUrdu ? t.analogy.ur : t.analogy.en;
              const termDef = isUrdu ? t.definition.ur : t.definition.en;
              const isCurrentPlaying = activeSpeakingId === t.id && isPlaying;

              return (
                <Card
                  key={t.id}
                  className="p-5 border border-neutral-200 hover:border-amber-400 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-neutral-900 text-base sm:text-lg">
                        {termTitle}
                      </h2>
                    </div>

                    <button
                      onClick={() => handleSpeak(t.id, `${termTitle}. ${termAnalogy}. ${termDef}`)}
                      aria-label={isCurrentPlaying ? 'Stop reading' : 'Read aloud'}
                      className={`p-2 rounded-xl transition-colors ${
                        isCurrentPlaying
                          ? 'bg-amber-600 text-white'
                          : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Analogy Box */}
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-amber-950">
                        {isUrdu ? 'روزمرہ مثال:' : 'Everyday Analogy:'}
                      </strong>
                      <span className="mt-0.5 block">{termAnalogy}</span>
                    </div>
                  </div>

                  {/* Formal Plain Language Meaning */}
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {termDef}
                  </p>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default Glossary;
