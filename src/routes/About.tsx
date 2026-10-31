import React from 'react';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { ShieldCheck, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  const { settings } = useStore();
  const isUrdu = settings.lang === 'ur';

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto p-4 sm:p-6 space-y-8 w-full">
        <header className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-primary-700">
              {isUrdu ? 'مشق کے بارے میں اور رازداری' : 'About Mashq & Privacy Transparency'}
            </h1>
            <Badge variant="primary">v1.0</Badge>
          </div>
          <p className="text-text-muted">
            {isUrdu
              ? 'پہلے مشق کریں، پھر اعتماد سے ٹیپ کریں۔ اصلی بمقابلہ فرضی انٹرفیس کی مکمل وضاحت۔'
              : 'Practise first. Tap with confidence. Complete disclosure of working vs simulated systems.'}
          </p>
        </header>

        {/* Working vs Simulated Matrix */}
        <section aria-labelledby="matrix-heading" className="space-y-4">
          <h2 id="matrix-heading" className="text-2xl font-bold text-text">
            {isUrdu ? 'اصلی کیا ہے اور فرضی کیا ہے؟' : 'Working Code vs. Simulated Practice'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Working Code */}
            <Card variant="default" className="border-success/40 space-y-3">
              <div className="flex items-center gap-2 text-success font-bold text-lg">
                <CheckCircle className="w-6 h-6" />
                <span>{isUrdu ? 'اصلی چلنے والا کوڈ (Working)' : 'Working (Real Code)'}</span>
              </div>
              <ul className="space-y-2 text-sm text-text-muted list-disc list-inside">
                <li>{isUrdu ? 'مشق انجن اور 4 سطحی اشارے (Hint Ladder)' : 'Mission engine, 4-level Hint Ladder & tests'}</li>
                <li>{isUrdu ? 'آواز کی رہنمائی (TTS) مع آف لائن فال بیک' : 'Voice Guide with offline fallback chain'}</li>
                <li>{isUrdu ? 'اعتماد کی پیمائش اور اسکلز میپ' : 'Confidence tracking (before/after scale)'}</li>
                <li>{isUrdu ? 'فیملی کارڈ اور کیو آر کوڈ جنریٹر' : 'Family Circle QR snapshot (lz-string)'}</li>
                <li>{isUrdu ? 'زبان، کنٹراسٹ، ٹیکسٹ سائز کی تبدیلی' : 'Bilingual RTL, text resizing, high contrast'}</li>
              </ul>
            </Card>

            {/* Simulated Practice */}
            <Card variant="practice" className="space-y-3">
              <div className="flex items-center gap-2 text-practice-fg font-bold text-lg">
                <ShieldCheck className="w-6 h-6" />
                <span>{isUrdu ? 'فرضی اور محفوظ موڈ (Simulated)' : 'Simulated (Practice Mode)'}</span>
              </div>
              <ul className="space-y-2 text-sm text-practice-fg/90 list-disc list-inside">
                <li>{isUrdu ? 'چیٹلی، سیف بینک، اسکیم لیب ایپس' : 'Chatly, SafeBank, Scam Lab simulated apps'}</li>
                <li>{isUrdu ? 'فرضی فون کالز، ایس ایم ایس اور او ٹی پی' : 'Simulated calls, SMS, OTPs, "Areeba" character'}</li>
                <li>{isUrdu ? 'بینک بیلنس، ٹرانسفرز اور رسیدیں' : 'Account balances, payments, reference numbers'}</li>
                <li>{isUrdu ? 'اصلی بینک یا سرور سے کوئی تعلق نہیں' : 'Zero real financial transactions or live APIs'}</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Privacy by Design */}
        <section aria-labelledby="privacy-heading" className="space-y-3">
          <h2 id="privacy-heading" className="text-2xl font-bold text-text">
            {isUrdu ? 'رازداری اور تحفظ' : 'Privacy by Design'}
          </h2>
          <Card variant="default" className="space-y-3">
            <p className="text-text leading-relaxed">
              {isUrdu
                ? 'مشق میں کسی لاگ ان، اکاؤنٹ یا کریڈٹ کارڈ کی ضرورت نہیں۔ تمام معلومات صرف آپ کے اس براؤزر میں لوکل طور پر محفوظ رہتی ہیں۔ شیئر کیے جانے والے لنکس میں صرف وہ مشقیں شامل ہوتی ہیں جنہیں آپ خود منتخب کریں۔'
                : 'Mashq requires no accounts, no passwords, and connects to no external backend tracking. All progress stays strictly on this device. Family share links contain only the completed practice snapshots you explicitly choose to include.'}
            </p>
          </Card>
        </section>

        {/* Team Credits */}
        <section aria-labelledby="credits-heading" className="space-y-3">
          <h2 id="credits-heading" className="text-xl font-bold text-text">
            {isUrdu ? 'کریڈٹس اور مقابلہ' : 'Event & Credits'}
          </h2>
          <Card variant="subtle" className="text-sm space-y-1">
            <p className="font-semibold text-text">Build4Better Hackathon · NED University</p>
            <p className="text-text-muted">Designed for parents, grandparents, and digital newcomers.</p>
          </Card>
        </section>
      </div>
    </AppShell>
  );
};

export default About;
