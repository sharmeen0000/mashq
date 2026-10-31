import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useStore } from '../../store/useStore';
import { missions } from '../../data/missions';
import { encodeShareCard, ShareCardPayload } from '../../utils/shareCard';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Share2, Check, Copy, CheckCheck } from 'lucide-react';

export interface ShareCardGeneratorProps {
  lang?: 'en' | 'ur';
}

export const ShareCardGenerator: React.FC<ShareCardGeneratorProps> = ({
  lang = 'en',
}) => {
  const { settings, progress } = useStore();
  const isUrdu = lang === 'ur';

  // Mission selections (default to all completed or in-progress)
  const availableMissionIds = Object.keys(missions);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    availableMissionIds.filter((id) => progress[id]?.status)
  );

  const [copied, setCopied] = useState(false);

  const toggleMission = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((m) => m !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const payload: ShareCardPayload = {
    v: 1,
    name: settings.name || 'Learner',
    lang: settings.lang,
    date: new Date().toISOString().split('T')[0],
    m: selectedIds.map((id) => {
      const p = progress[id];
      return {
        id,
        b: p?.confidenceBefore,
        a: p?.confidenceAfter,
        s: p?.stepsNeedingSupport || [],
        d: p?.lastPracticed || new Date().toISOString().split('T')[0],
      };
    }),
  };

  const encoded = encodeShareCard(payload);
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/circle?c=${encoded}`
      : `/circle?c=${encoded}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Card variant="default" className="p-5 sm:p-6 space-y-6 border-2 border-primary-600/40">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-full bg-primary-100 text-primary-700">
          <Share2 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-text">
            {isUrdu ? 'فیملی شیئر کارڈ بنائیں' : 'Create Family Progress Card'}
          </h3>
          <p className="text-xs text-text-muted">
            {isUrdu
              ? 'صرف وہ مشقیں شیئر ہوں گی جنہیں آپ خود منتخب کریں گے۔'
              : 'Choose which practices to include in this private snapshot.'}
          </p>
        </div>
      </div>

      {/* Checkboxes for available missions */}
      <div className="space-y-2.5">
        <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
          {isUrdu ? 'مشقیں منتخب کریں:' : 'Select practices to share:'}
        </span>
        {availableMissionIds.map((id) => {
          const m = missions[id];
          const isSelected = selectedIds.includes(id);
          const status = progress[id]?.status || 'new';

          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleMission(id)}
              className={`w-full p-3.5 rounded-xl border-2 flex items-center justify-between text-start transition-all ${
                isSelected
                  ? 'bg-primary-100/60 border-primary-600 text-text font-semibold shadow-1'
                  : 'bg-surface border-border text-text-muted'
              }`}
            >
              <span className="text-sm sm:text-base">
                {isUrdu ? m.title.ur : m.title.en}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-pill bg-surface border border-border">
                  {status}
                </span>
                <div
                  className={`w-6 h-6 rounded-md border flex items-center justify-center ${
                    isSelected ? 'bg-primary-700 text-white border-primary-700' : 'border-border'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* QR Code and Link */}
      {selectedIds.length > 0 ? (
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center gap-6 justify-around">
          {/* QR Code Box */}
          <div className="p-4 bg-white rounded-2xl shadow-2 border-2 border-border flex flex-col items-center gap-2">
            <QRCodeSVG value={shareUrl} size={160} level="M" />
            <span className="text-[11px] font-bold text-text-muted">
              {isUrdu ? 'کیمرے سے اسکین کریں' : 'Scan with helper phone'}
            </span>
          </div>

          {/* Copy Link Actions */}
          <div className="flex-1 space-y-3 w-full">
            <p className="text-xs text-text-muted leading-relaxed">
              {isUrdu
                ? '🔒 اس لنک میں صرف مشق کی تاریخ اور اعتماد درج ہے۔ انٹرنیٹ پر کوئی اکاؤنٹ نہیں بنایا گیا۔'
                : '🔒 Encoded directly in this link. No accounts, no servers, zero personal data.'}
            </p>

            <Button
              variant={copied ? 'primary' : 'secondary'}
              fullWidth
              size="normal"
              onClick={handleCopy}
              className="text-sm font-bold"
            >
              {copied ? (
                <>
                  <CheckCheck className="w-5 h-5 text-emerald-400" />
                  <span>{isUrdu ? 'لنک کاپی ہو گیا!' : 'Link Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span>{isUrdu ? 'لنک کاپی کریں' : 'Copy Private Share Link'}</span>
                </>
              )}
            </Button>
          </div>
        </div>
      ) : (
        <p className="text-center text-sm text-text-muted py-4">
          {isUrdu ? 'شیئر کرنے کے لیے کم از کم ایک مشق منتخب کریں۔' : 'Select at least one practice above to generate a card.'}
        </p>
      )}
    </Card>
  );
};

export default ShareCardGenerator;
