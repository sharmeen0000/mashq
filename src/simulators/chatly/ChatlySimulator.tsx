import React from 'react';
import { Step, SimEvent } from '../../types/mission';
import { Phone, Video, Mic } from 'lucide-react';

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

  return (
    <div className="flex-1 flex flex-col bg-[#F8F9FA] text-[#1E1E2F] select-none h-full relative">
      {/* Chatly Top Bar (Original Indigo Palette #5B4BDB) */}
      <div className="bg-[#5B4BDB] text-white p-3.5 flex items-center justify-between shadow-1">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-base">
            A
          </div>
          <div>
            <h3 className="font-bold text-base leading-tight">
              {isUrdu ? 'اریبہ (پوتی)' : 'Areeba (Granddaughter)'}
            </h3>
            <span className="text-[11px] text-white/80 block">online</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
            aria-label="Audio call"
          >
            <Phone className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
            aria-label="Video call"
          >
            <Video className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Screen 1: Chat View */}
      {currentStep.screen === 'chat' && (
        <div className="flex-1 p-4 flex flex-col justify-end space-y-3">
          <div className="max-w-[85%] bg-white border border-[#E2E8F0] p-4 rounded-2xl rounded-tl-sm shadow-1 space-y-2">
            <p className="text-sm">
              {isUrdu
                ? 'دادی جان! سب فیملی کال میں موجود ہیں، جلدی سے اس لنک پر آ جائیں:'
                : 'Dadi! Everyone is waiting on the family video call, please join here:'}
            </p>
            <button
              type="button"
              data-target="chat-call-link"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'chat-call-link' })
              }
              className="w-full min-h-[56px] px-4 py-2.5 rounded-lg bg-[#5B4BDB]/10 text-[#5B4BDB] font-bold text-sm text-start flex items-center gap-2 hover:bg-[#5B4BDB]/20 transition-colors border border-[#5B4BDB]/30 active:scale-[0.98]"
            >
              <Video className="w-5 h-5 flex-shrink-0" />
              <span className="underline">chatly.call/family-reunion</span>
            </button>
          </div>
        </div>
      )}

      {/* Screen 2 & 3: Permission Prompts */}
      {(currentStep.screen === 'permission-camera' ||
        currentStep.screen === 'permission-mic') && (
        <div className="flex-1 p-4 flex flex-col items-center justify-center bg-black/40">
          <div className="w-full bg-white rounded-2xl p-6 shadow-3 space-y-4 text-center animate-in zoom-in-95">
            <div className="w-14 h-14 rounded-full bg-primary-100 text-[#5B4BDB] mx-auto flex items-center justify-center">
              {currentStep.screen === 'permission-camera' ? (
                <Video className="w-8 h-8" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </div>
            <div>
              <h4 className="font-bold text-lg">
                {currentStep.screen === 'permission-camera'
                  ? isUrdu
                    ? 'چیٹلی کو ویڈیو ریکارڈ کرنے کی اجازت دیں؟'
                    : 'Allow Chatly to record video?'
                  : isUrdu
                    ? 'چیٹلی کو آڈیو ریکارڈ کرنے کی اجازت دیں؟'
                    : 'Allow Chatly to record audio?'}
              </h4>
              <p className="text-xs text-text-muted mt-1">
                {isUrdu
                  ? 'یہ اجازت فیملی کال کے لیے ضروری ہے۔'
                  : 'Required to let your family see and hear you on call.'}
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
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
                className="w-full min-h-[56px] py-3 rounded-lg bg-[#5B4BDB] text-white font-bold text-base hover:opacity-90 active:scale-98 transition-all"
              >
                {isUrdu ? 'ایپ استعمال کرتے ہوئے اجازت دیں' : 'While using the app'}
              </button>
              <button
                type="button"
                className="w-full min-h-[48px] py-2 rounded-lg text-text-muted text-sm font-semibold hover:bg-surface-alt"
              >
                {isUrdu ? 'صرف اس بار' : 'Only this time'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Screen 4: Pre-Join Preview */}
      {currentStep.screen === 'preview' && (
        <div className="flex-1 p-5 flex flex-col justify-between bg-neutral-900 text-white">
          <div className="text-center pt-6 space-y-2">
            <h3 className="text-xl font-bold">
              {isUrdu ? 'فیملی ویڈیو روم' : 'Family Video Room'}
            </h3>
            <p className="text-xs text-white/70">Areeba, Hamza are in this call</p>
          </div>

          <div className="w-36 h-36 mx-auto rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center text-4xl font-bold shadow-2">
            👵
          </div>

          <div className="space-y-4 pb-4">
            <button
              type="button"
              data-target="preview-join-btn"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'preview-join-btn' })
              }
              className="w-full min-h-[64px] py-4 rounded-xl bg-success text-white font-bold text-xl hover:opacity-90 shadow-2 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <Video className="w-6 h-6" />
              <span>{isUrdu ? 'کال میں شامل ہوں' : 'Join Call'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Screen 5: In-Call Active Screen */}
      {currentStep.screen === 'incall' && (
        <div className="flex-1 flex flex-col justify-between bg-neutral-900 text-white p-4 relative">
          {/* Main Remote Video (Areeba) */}
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-28 h-28 rounded-full bg-emerald-800/80 border-4 border-emerald-400 flex items-center justify-center text-5xl shadow-3">
              👧
            </div>
            <div className="space-y-1">
              <span className="font-bold text-lg block">
                {isUrdu ? 'اریبہ' : 'Areeba'}
              </span>
              <span className="px-3 py-1 rounded-pill bg-black/40 text-xs font-mono text-emerald-400 inline-block">
                00:45
              </span>
            </div>

            {/* Reactive Speech Bubble from Areeba */}
            {currentStep.reactive && currentStep.reactive[0] && (
              <div className="p-3 bg-white/95 text-neutral-900 rounded-xl shadow-3 max-w-[85%] text-sm font-semibold border-2 border-[#5B4BDB] animate-in slide-in-from-top-2">
                💬 {isUrdu ? currentStep.reactive[0].say.ur : currentStep.reactive[0].say.en}
              </div>
            )}
          </div>

          {/* Self View Floating Window */}
          <div className="absolute top-4 right-4 w-24 h-32 rounded-xl bg-neutral-800 border-2 border-white/40 flex flex-col items-center justify-center shadow-3">
            <span className="text-3xl">👵</span>
            <span className="text-[10px] text-white/70 mt-1">You</span>
          </div>

          {/* Call Control Action Bar */}
          <div className="bg-neutral-800/95 border border-white/10 rounded-2xl p-3 flex items-center justify-around gap-2">
            <button
              type="button"
              data-target="call-mic-btn"
              onClick={() => onEvent({ type: 'tap', targetId: 'call-mic-btn' })}
              aria-label="Microphone Toggle"
              className="min-h-[56px] min-w-[56px] rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center shadow-1 active:scale-95 transition-all"
            >
              <Mic className="w-6 h-6" />
            </button>

            <button
              type="button"
              data-target="call-camera-btn"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'call-camera-btn' })
              }
              aria-label="Camera Toggle"
              className="min-h-[56px] min-w-[56px] rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center shadow-1 active:scale-95 transition-all"
            >
              <Video className="w-6 h-6" />
            </button>

            <button
              type="button"
              data-target="call-end-btn"
              onClick={() => onEvent({ type: 'tap', targetId: 'call-end-btn' })}
              aria-label="End Call"
              className="min-h-[56px] min-w-[56px] rounded-full bg-danger text-white flex items-center justify-center shadow-2 active:scale-95 transition-all"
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
