import React, { useState, useEffect } from 'react';
import { Step, SimEvent } from '../../types/mission';
import { useSimState } from '../../engine/simState';
import useVoice from '../../hooks/useVoice';
import {
  Phone,
  Video,
  Mic,
  MicOff,
  VideoOff,
  CheckCheck,
  Paperclip,
  Smile,
  MoreVertical,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export interface ChatlySimulatorProps {
  currentStep: Step;
  onEvent: (evt: SimEvent) => void;
  lang?: 'en' | 'ur';
}

export const ChatlySimulator: React.FC<ChatlySimulatorProps> = ({
  currentStep,
  onEvent,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';
  const { setStateValue } = useSimState();
  const { speak } = useVoice();

  // Internal simulated phone states
  const [micMuted, setMicMuted] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);
  const [areebaMessage, setAreebaMessage] = useState(
    isUrdu
      ? 'دادی جان! مجھے آپ کی آواز نہیں آ رہی، مائیک آن کیجیے۔'
      : 'Dadi, I cannot hear you yet! Please tap the mic to unmute.'
  );

  // Sync with simState
  useEffect(() => {
    setStateValue('micMuted', micMuted);
    setStateValue('cameraOn', cameraOn);
  }, [micMuted, cameraOn, setStateValue]);

  // Reactive speech from Areeba
  useEffect(() => {
    if (currentStep.screen === 'incall') {
      if (micMuted) {
        const msg = isUrdu
          ? 'دادی جان! مجھے آپ کی آواز نہیں آ رہی، مائیک آن کیجیے۔'
          : 'Dadi, I cannot hear you yet! Please unmute your microphone.';
        setAreebaMessage(msg);
        speak(msg, { speaker: 'areeba' });
      } else if (!cameraOn) {
        const msg = isUrdu
          ? 'دادی جان! اب آواز آ رہی ہے۔ کیا کیمرہ بھی آن کر سکتی ہیں؟'
          : 'Dadi! Now I can hear you clearly. Can you turn on your camera too?';
        setAreebaMessage(msg);
        speak(msg, { speaker: 'areeba' });
      } else {
        const msg = isUrdu
          ? 'ماشاءاللہ دادی! اب میں آپ کا چہرہ دیکھ سکتی ہوں۔ السلام علیکم!'
          : 'Dadi, I can see you now! Assalam o Alaikum! So happy to see you!';
        setAreebaMessage(msg);
        speak(msg, { speaker: 'areeba' });
      }
    }
  }, [currentStep.screen, micMuted, cameraOn, isUrdu, speak]);

  const handleMicToggle = () => {
    const next = !micMuted;
    setMicMuted(next);
    onEvent({ type: 'tap', targetId: 'call-mic-btn' });
  };

  const handleCameraToggle = () => {
    const next = !cameraOn;
    setCameraOn(next);
    onEvent({ type: 'tap', targetId: 'call-camera-btn' });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F3F2FA] text-[#1E1E2F] select-none h-full relative font-sans overflow-hidden">
      {/* 1. Hardware Status Bar */}
      <div className="bg-[#5B4BDB] text-white px-5 py-1.5 flex items-center justify-between text-xs font-semibold select-none">
        <span>9:41</span>
        <div className="flex items-center gap-2">
          <span>Chatly 5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* 2. Top Chatly Navigation Bar */}
      <div className="bg-[#5B4BDB] text-white px-4 py-3 flex items-center justify-between shadow-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"
            aria-label="Back"
          >
            {isUrdu ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          </button>

          {/* Avatar with active green dot */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center font-bold text-base shadow-1">
              👧
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#5B4BDB]" />
          </div>

          <div>
            <h3 className="font-bold text-base leading-tight">
              {isUrdu ? 'اریبہ (پوتی)' : 'Areeba (Granddaughter)'}
            </h3>
            <span className="text-[11px] text-white/80 block">
              {isUrdu ? 'آن لائن' : 'online'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Audio Call"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <Phone className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Video Call"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <Video className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="More"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* SCREEN 1: Chat View */}
      {currentStep.screen === 'chat' && (
        <div className="flex-1 flex flex-col justify-between p-4 overflow-y-auto">
          {/* Date Separator */}
          <div className="text-center my-2">
            <span className="px-3 py-1 rounded-pill bg-[#E6E4F8] text-[#5B4BDB] text-xs font-semibold shadow-sm">
              {isUrdu ? 'آج' : 'Today'}
            </span>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-end">
            {/* Earlier Message Bubble */}
            <div className="self-start max-w-[85%] bg-white border border-[#DDD9F5] p-3.5 rounded-2xl rounded-tl-sm shadow-1 space-y-1">
              <p className="text-sm">
                {isUrdu
                  ? 'السلام علیکم دادی جان! کیسی ہیں آپ؟'
                  : 'Assalam o Alaikum Dadi! How are you feeling today?'}
              </p>
              <span className="text-[10px] text-text-muted text-end block">
                9:38 AM
              </span>
            </div>

            {/* Video Call Invitation Bubble with Blue Target Link */}
            <div className="self-start max-w-[88%] bg-white border-2 border-[#5B4BDB]/30 p-4 rounded-2xl rounded-tl-sm shadow-2 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5B4BDB] uppercase tracking-wide">
                <Video className="w-4 h-4" />
                <span>{isUrdu ? 'فیملی ویڈیو کال' : 'Family Video Room'}</span>
              </div>

              <p className="text-sm font-medium leading-relaxed">
                {isUrdu
                  ? 'سب فیملی ممبرز کال میں جمع ہیں۔ آپ بھی جلدی سے نیچے والے لنک پر کلک کر کے شامل ہو جائیں:'
                  : 'Everyone is already gathered in the video call! Please tap the blue link to join us:'}
              </p>

              {/* Tappable Meeting Link */}
              <button
                type="button"
                data-target="chat-call-link"
                onClick={() =>
                  onEvent({ type: 'tap', targetId: 'chat-call-link' })
                }
                className="w-full min-h-[56px] p-3 rounded-xl bg-[#5B4BDB]/10 text-[#5B4BDB] font-bold text-sm text-start flex items-center justify-between border-2 border-[#5B4BDB]/30 hover:bg-[#5B4BDB]/20 active:scale-[0.98] transition-all shadow-1"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-9 h-9 rounded-full bg-[#5B4BDB] text-white flex items-center justify-center flex-shrink-0">
                    <Video className="w-5 h-5" />
                  </div>
                  <span className="underline font-mono text-xs sm:text-sm truncate">
                    chatly.call/family-reunion
                  </span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-pill bg-[#5B4BDB] text-white flex-shrink-0">
                  {isUrdu ? 'کھولیں' : 'Open'}
                </span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-text-muted pt-1">
                <span>9:40 AM</span>
                <span className="flex items-center gap-1 text-[#5B4BDB]">
                  <CheckCheck className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Simulated Composer Bar */}
          <div className="pt-3 flex items-center gap-2">
            <div className="flex-1 min-h-[52px] bg-white border border-[#DDD9F5] rounded-full px-4 flex items-center justify-between shadow-1">
              <span className="text-text-muted text-sm">
                {isUrdu ? 'میسج لکھیں...' : 'Message...'}
              </span>
              <div className="flex items-center gap-2 text-text-muted">
                <Paperclip className="w-5 h-5" />
                <Smile className="w-5 h-5" />
              </div>
            </div>
            <div className="w-13 h-13 min-h-[52px] min-w-[52px] rounded-full bg-[#5B4BDB] text-white flex items-center justify-center shadow-1">
              <Mic className="w-6 h-6" />
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 2 & 3: Permission Dialogs */}
      {(currentStep.screen === 'permission-camera' ||
        currentStep.screen === 'permission-mic') && (
        <div className="flex-1 p-5 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-[340px] bg-white rounded-2xl p-6 shadow-3 space-y-4 text-center animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-[#EEEDFA] text-[#5B4BDB] mx-auto flex items-center justify-center shadow-1">
              {currentStep.screen === 'permission-camera' ? (
                <Video className="w-8 h-8" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </div>

            <div className="space-y-1.5">
              <h4 className="font-bold text-xl text-text">
                {currentStep.screen === 'permission-camera'
                  ? isUrdu
                    ? 'چیٹلی کو ویڈیو کی اجازت دیں؟'
                    : 'Allow Chatly to record video?'
                  : isUrdu
                    ? 'چیٹلی کو آڈیو کی اجازت دیں؟'
                    : 'Allow Chatly to record audio?'}
              </h4>
              <p className="text-xs text-text-muted leading-relaxed">
                {isUrdu
                  ? 'ویڈیو کال میں خاندان والوں سے بات کرنے کے لیے یہ اجازت درکار ہے۔'
                  : 'Required for your family to see your smile and hear your voice during video calls.'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                data-target={
                  currentStep.screen === 'permission-camera'
                    ? 'perm-camera-allow'
                    : 'perm-mic-allow'
                }
                onClick={() =>
                  onEvent({
                    type: 'tap',
                    targetId:
                      currentStep.screen === 'permission-camera'
                        ? 'perm-camera-allow'
                        : 'perm-mic-allow',
                  })
                }
                className="w-full min-h-[56px] py-3.5 rounded-xl bg-[#5B4BDB] text-white font-bold text-base hover:opacity-90 active:scale-98 transition-all shadow-1"
              >
                {isUrdu ? 'ایپ استعمال کرتے ہوئے اجازت دیں' : 'While using the app'}
              </button>

              <button
                type="button"
                className="w-full min-h-[48px] py-2 rounded-xl text-text-muted text-sm font-semibold hover:bg-surface-alt transition-colors"
              >
                {isUrdu ? 'صرف اس بار' : 'Only this time'}
              </button>

              <button
                type="button"
                className="w-full min-h-[44px] py-2 rounded-xl text-text-muted text-sm font-semibold hover:bg-surface-alt transition-colors"
              >
                {isUrdu ? 'اجازت نہ دیں' : 'Don’t allow'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 4: Pre-Join Room Preview */}
      {currentStep.screen === 'preview' && (
        <div className="flex-1 p-6 flex flex-col justify-between bg-neutral-900 text-white">
          <div className="text-center pt-4 space-y-2">
            <span className="px-3 py-1 rounded-pill bg-white/10 text-xs font-semibold text-emerald-400">
              ● {isUrdu ? 'روم فعال ہے' : 'Room is Live'}
            </span>
            <h3 className="text-2xl font-bold">
              {isUrdu ? 'فیملی کال روم' : 'Family Call Room'}
            </h3>
            <p className="text-xs text-white/70">Areeba, Hamza are waiting for you</p>
          </div>

          {/* Self Preview Avatar (Safe illustrated replacement) */}
          <div className="relative mx-auto my-auto text-center space-y-3">
            <div className="w-36 h-36 rounded-full bg-white/10 border-4 border-[#5B4BDB] flex items-center justify-center text-6xl shadow-3">
              👵
            </div>
            <span className="px-3 py-1 rounded-pill bg-black/60 text-xs font-semibold text-white/90">
              {isUrdu ? 'آپ کا کیمرہ تیار ہے' : 'Your video preview'}
            </span>
          </div>

          {/* Join Call Button */}
          <div className="space-y-3 pb-4">
            <button
              type="button"
              data-target="preview-join-btn"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'preview-join-btn' })
              }
              className="w-full min-h-[64px] py-4 rounded-xl bg-success text-white font-bold text-xl hover:opacity-90 shadow-2 active:scale-98 transition-all flex items-center justify-center gap-3"
            >
              <Video className="w-6 h-6" />
              <span>{isUrdu ? 'کال میں شامل ہوں' : 'Join Call'}</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 5: Active In-Call Screen with Reactive Character Areeba */}
      {currentStep.screen === 'incall' && (
        <div className="flex-1 flex flex-col justify-between bg-neutral-950 text-white p-4 relative">
          {/* Top Bar with Timer */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-white/80">Family Reunion</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-pill bg-white/10 text-xs font-mono text-emerald-400">
              01:12
            </span>
          </div>

          {/* Remote Granddaughter Tile (Areeba) */}
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 my-2">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-emerald-900 border-4 border-emerald-400 flex items-center justify-center text-6xl shadow-3">
                👧
              </div>
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-neutral-950" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-xl">
                {isUrdu ? 'اریبہ' : 'Areeba'}
              </h4>
              <span className="text-xs text-white/60">
                {isUrdu ? 'ویڈیو کال پر موجود ہیں' : 'Speaking...'}
              </span>
            </div>

            {/* Areeba's Reactive Speech Bubble */}
            <div className="max-w-[90%] p-4 rounded-2xl bg-white text-neutral-900 shadow-3 border-2 border-[#5B4BDB] text-sm sm:text-base font-semibold leading-relaxed animate-in slide-in-from-top-2">
              <span className="text-xs font-bold text-[#5B4BDB] block mb-1">
                👧 {isUrdu ? 'اریبہ کہہ رہی ہے:' : 'Areeba says:'}
              </span>
              <p>{areebaMessage}</p>
            </div>
          </div>

          {/* Floating Self View (Dadi) */}
          <div className="absolute top-12 right-4 w-24 h-32 rounded-xl bg-neutral-800 border-2 border-white/30 flex flex-col items-center justify-center shadow-3 overflow-hidden">
            {cameraOn ? (
              <span className="text-4xl">👵</span>
            ) : (
              <div className="flex flex-col items-center text-white/50">
                <VideoOff className="w-6 h-6 mb-1" />
                <span className="text-[10px]">Off</span>
              </div>
            )}
            <span className="text-[10px] text-white/70 mt-1 font-semibold">
              {isUrdu ? 'آپ' : 'You'}
            </span>
          </div>

          {/* Call Controls Bar (Mute, Camera, Flip, End) */}
          <div className="bg-neutral-900/95 border border-white/10 rounded-2xl p-3 flex items-center justify-around gap-2 shadow-2">
            {/* Microphone Button */}
            <button
              type="button"
              data-target="call-mic-btn"
              onClick={handleMicToggle}
              aria-label={
                micMuted
                  ? isUrdu
                    ? 'مائیکروفون آن کریں'
                    : 'Unmute microphone'
                  : isUrdu
                    ? 'مائیکروفون بند کریں'
                    : 'Mute microphone'
              }
              className={`min-h-[56px] min-w-[56px] rounded-full flex items-center justify-center transition-all shadow-1 active:scale-95 ${
                micMuted
                  ? 'bg-danger text-white animate-pulse'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {micMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>

            {/* Camera Button */}
            <button
              type="button"
              data-target="call-camera-btn"
              onClick={handleCameraToggle}
              aria-label={
                cameraOn
                  ? isUrdu
                    ? 'کیمرہ بند کریں'
                    : 'Turn camera off'
                  : isUrdu
                    ? 'کیمرہ آن کریں'
                    : 'Turn camera on'
              }
              className={`min-h-[56px] min-w-[56px] rounded-full flex items-center justify-center transition-all shadow-1 active:scale-95 ${
                cameraOn
                  ? 'bg-white/20 text-white hover:bg-white/30'
                  : 'bg-danger text-white animate-pulse'
              }`}
            >
              {cameraOn ? (
                <Video className="w-6 h-6" />
              ) : (
                <VideoOff className="w-6 h-6" />
              )}
            </button>

            {/* Flip Camera Button */}
            <button
              type="button"
              aria-label="Flip Camera"
              className="min-h-[56px] min-w-[56px] rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-all shadow-1 active:scale-95"
            >
              <RefreshCw className="w-6 h-6" />
            </button>

            {/* End Call Button */}
            <button
              type="button"
              data-target="call-end-btn"
              onClick={() => onEvent({ type: 'tap', targetId: 'call-end-btn' })}
              aria-label={isUrdu ? 'کال ختم کریں' : 'End Call'}
              className="min-h-[56px] min-w-[56px] rounded-full bg-danger text-white hover:opacity-90 flex items-center justify-center shadow-2 active:scale-95 transition-all"
            >
              <Phone className="w-6 h-6 rotate-[135deg]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatlySimulator;
