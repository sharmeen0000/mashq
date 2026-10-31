#!/usr/bin/env python3
"""
MASHQ (مشق) — Studio Audio Pack Generator (Dev-time build script)
Generates neural Urdu and English MP3 audio files using Microsoft Edge TTS.
Voices:
  - Urdu Coach / Saathi: ur-PK-UzmaNeural (Female)
  - Urdu Bank Officer: ur-PK-AsadNeural (Male)
  - English Coach: en-IN-NeerjaNeural (Female)
  - English Bank Officer: en-GB-SoniaNeural (Female)

Usage:
  pip install edge-tts
  python scripts/generate-audio.py
"""

import asyncio
import hashlib
import json
import os
import sys

# Audio output directories
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
UR_AUDIO_DIR = os.path.join(PUBLIC_AUDIO_DIR, "ur")
EN_AUDIO_DIR = os.path.join(PUBLIC_AUDIO_DIR, "en")
MANIFEST_PATH = os.path.join(PUBLIC_AUDIO_DIR, "manifest.json")

# Core lines to voice for offline playback
LINES_TO_VOICE = [
    # Mission 1: Chatly Video Call
    {
        "id": "chatly-step1-instr",
        "speaker": "coach",
        "en": "Tap the blue meeting link in the message",
        "ur": "میسج کے اندر نیلے رنگ کے کال لنک پر ٹیپ کریں"
    },
    {
        "id": "chatly-step1-why",
        "speaker": "coach",
        "en": "Call links connect you directly to the family video room.",
        "ur": "یہ لنک آپ کو براہ راست فیملی کال روم سے جوڑتا ہے۔"
    },
    {
        "id": "chatly-step2-instr",
        "speaker": "coach",
        "en": 'Tap "Allow" so family can see you',
        "ur": 'کیمرہ کھولنے کے لیے "اجازت دیں" پر ٹیپ کریں'
    },
    {
        "id": "chatly-step3-instr",
        "speaker": "coach",
        "en": 'Tap "Allow" so family can hear your voice',
        "ur": 'مائیک کھولنے کے لیے "اجازت دیں" پر ٹیپ کریں'
    },
    {
        "id": "chatly-step4-instr",
        "speaker": "coach",
        "en": 'Tap the green "Join Call" button to enter',
        "ur": 'کال میں شامل ہونے کے لیے سبز "جوائن کریں" بٹن دبائیں'
    },
    {
        "id": "chatly-step5-instr",
        "speaker": "coach",
        "en": "Tap the red microphone button to unmute",
        "ur": "اپنی آواز کھولنے کے لیے سرخ مائیک کے بٹن پر ٹیپ کریں"
    },
    {
        "id": "areeba-muted-line",
        "speaker": "areeba",
        "en": "Dadi, I can't hear you! Did you press the red mic button?",
        "ur": "دادی جان، آپ کی آواز نہیں آ رہی! کیا سرخ مائیک کا بٹن بند ہے؟"
    },
    {
        "id": "areeba-happy-line",
        "speaker": "areeba",
        "en": "Assalam o Alaikum Dadi! I can hear you clearly now!",
        "ur": "السلام علیکم دادی جان! اب آپ کی پیاری آواز بالکل صاف آ رہی ہے!"
    },

    # Mission 2: SafeBank Money Transfer & Fraud Call Trap
    {
        "id": "safebank-step1-instr",
        "speaker": "coach",
        "en": "Enter your 4-digit secret PIN using the keypad",
        "ur": "نمبر پیڈ کی مدد سے اپنا 4 ہندسوں کا خفیہ پن کوڈ درج کریں"
    },
    {
        "id": "safebank-step2-instr",
        "speaker": "coach",
        "en": 'Tap "Send Money" to transfer funds to family',
        "ur": 'رقم منتقل کرنے کے لیے "پیسے بھیجیں" پر ٹیپ کریں'
    },
    {
        "id": "safebank-step3-instr",
        "speaker": "coach",
        "en": 'Select "Hamza" from your saved beneficiaries',
        "ur": 'اپنے پیاروں میں سے "حمزہ" کا نام منتخب کریں'
    },
    {
        "id": "safebank-step4-instr",
        "speaker": "coach",
        "en": "Enter Rs. 1000 and tap Next",
        "ur": "1000 روپے درج کریں اور آگے بڑھیں"
    },
    {
        "id": "safebank-step5-instr",
        "speaker": "coach",
        "en": 'Double check recipient name is Hamza, then tap "Confirm"',
        "ur": 'تسلی کر لیں کہ نام حمزہ ہی ہے، پھر "تصدیق کریں" دبائیں'
    },
    {
        "id": "safebank-step6-instr",
        "speaker": "coach",
        "en": "Read the SMS code from the top and enter it here",
        "ur": "اوپر آئے ہوئے ایس ایم ایس سے کوڈ دیکھ کر یہاں درج کریں"
    },
    {
        "id": "bank-officer-trap",
        "speaker": "officer",
        "en": "This is State Bank verification. Please tell me your 6-digit OTP code immediately.",
        "ur": "ہم ہیڈ آفس سے بول رہے ہیں۔ فنڈز بلاک ہونے سے بچانے کے لیے فوری او ٹی پی کوڈ بتائیں۔"
    },

    # Mission 3: Scam Lab Red Flags
    {
        "id": "scamlab-step1-instr",
        "speaker": "coach",
        "en": "Tap the red flag: Asking for a fee to claim a prize is always a scam",
        "ur": 'سرخ نشان پر ٹیپ کریں: انعام کے بدلے رقم مانگنا 100 فیصد دھوکہ ہے'
    },

    # Saathi Core Voice Reassurances
    {
        "id": "saathi-calm-reassure",
        "speaker": "saathi",
        "en": "Take a calm breath. You are in Mashq practice mode. Nothing can break here.",
        "ur": "پرسکون سانس لیں۔ آپ مشق کے محفوظ اسٹوڈیو میں ہیں۔ یہاں کچھ بھی خراب نہیں ہو سکتا۔"
    },
    {
        "id": "saathi-welcome-line",
        "speaker": "saathi",
        "en": "I am right here with you. There is no hurry. What would you like to practise today?",
        "ur": "میں آپ کے ساتھ ہوں۔ کوئی جلدی نہیں۔ آج آپ کس چیز کی مشق کرنا چاہیں گی؟"
    }
]

def text_hash(text: str) -> str:
    """Generate deterministic 10-char hex hash from text."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:10]

async def generate_speech_files():
    os.makedirs(UR_AUDIO_DIR, exist_ok=True)
    os.makedirs(EN_AUDIO_DIR, exist_ok=True)

    manifest = {}

    try:
        import edge_tts
        has_edge_tts = True
    except ImportError:
        print("[!] edge-tts is not installed in the python environment.")
        print("    Run: pip install edge-tts")
        has_edge_tts = False

    for item in LINES_TO_VOICE:
        line_id = item["id"]
        speaker = item.get("speaker", "coach")

        # Voice selection
        ur_voice = "ur-PK-AsadNeural" if speaker in ["officer", "hamza"] else "ur-PK-UzmaNeural"
        en_voice = "en-GB-SoniaNeural" if speaker == "officer" else "en-IN-NeerjaNeural"

        # Pitch adjustment for characters
        ur_pitch = "+25Hz" if speaker == "areeba" else "-5Hz" if speaker == "officer" else "+0Hz"
        en_pitch = "+25Hz" if speaker == "areeba" else "-5Hz" if speaker == "officer" else "+0Hz"

        # Urdu Generation
        ur_text = item["ur"]
        ur_hash = text_hash(ur_text)
        ur_filename = f"{ur_hash}.mp3"
        ur_filepath = os.path.join(UR_AUDIO_DIR, ur_filename)

        # English Generation
        en_text = item["en"]
        en_hash = text_hash(en_text)
        en_filename = f"{en_hash}.mp3"
        en_filepath = os.path.join(EN_AUDIO_DIR, en_filename)

        manifest[line_id] = {
            "ur": {
                "file": f"/audio/ur/{ur_filename}",
                "hash": ur_hash,
                "text": ur_text,
                "voice": ur_voice,
                "speaker": speaker
            },
            "en": {
                "file": f"/audio/en/{en_filename}",
                "hash": en_hash,
                "text": en_text,
                "voice": en_voice,
                "speaker": speaker
            }
        }

        if has_edge_tts:
            if not os.path.exists(ur_filepath):
                print(f"[+] Generating UR: {ur_filename} ({speaker})")
                communicate_ur = edge_tts.Communicate(ur_text, ur_voice, pitch=ur_pitch)
                await communicate_ur.save(ur_filepath)
            
            if not os.path.exists(en_filepath):
                print(f"[+] Generating EN: {en_filename} ({speaker})")
                communicate_en = edge_tts.Communicate(en_text, en_voice, pitch=en_pitch)
                await communicate_en.save(en_filepath)

    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"\n[✓] Audio manifest written to {MANIFEST_PATH}")
    print(f"[✓] {len(manifest)} dialogue lines mapped.")

if __name__ == "__main__":
    asyncio.run(generate_speech_files())
