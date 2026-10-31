import { Mission } from '../../types/mission';

export const missions: Record<string, Mission> = {
  'chatly-join-call': {
    id: 'chatly-join-call',
    simulator: 'chatly',
    path: 'connect',
    title: {
      en: 'Join a family video call',
      ur: 'فیملی ویڈیو کال میں شامل ہوں',
    },
    benefit: {
      en: 'Learn how to answer a call link, turn on your camera and microphone, and chat with grandchildren with confidence.',
      ur: 'ویڈیو کال کا لنک کھولنے، کیمرہ اور مائیک آن کرنے، اور بچوں سے اطمینان سے بات کرنے کا طریقہ سیکھیں۔',
    },
    minutes: 4,
    skills: ['Video call link', 'Camera permission', 'Microphone permission', 'Unmuting'],
    worryCards: {
      breaking: {
        en: 'Nothing can break. Tapping the wrong icon in a practice call cannot delete anything or call strangers.',
        ur: 'کچھ بھی خراب نہیں ہو سکتا۔ مشق میں غلط بٹن دبانے سے نہ فون خراب ہوگا اور نہ اجنبی کو کال جائے گی۔',
      },
      money: {
        en: 'Video calling uses standard data or home Wi-Fi; it never charges your bank account or credit card.',
        ur: 'ویڈیو کال گھر کے انٹرنیٹ یا وائی فائی پر چلتی ہے، اس کا آپ کے بینک اکاؤنٹ سے کوئی تعلق نہیں۔',
      },
      tricked: {
        en: 'Here you will practice ignoring random banners or spam ads that appear during calls.',
        ur: 'یہاں آپ کال کے دوران آنے والے بے بنیاد اشتہارات کو نظر انداز کرنا سیکھیں گے۔',
      },
      foolish: {
        en: 'Grandchildren love seeing you! Unmuting takes practice, and it is completely normal to take a moment.',
        ur: 'بچے آپ سے بات کر کے خوش ہوتے ہیں۔ مائیک آن کرنا سبھی سیکھتے ہیں، ہچکچاہٹ بالکل فطری ہے۔',
      },
    },
    steps: [
      {
        id: 'step-open-link',
        screen: 'chat',
        title: { en: 'Open the Call Link', ur: 'کال کا لنک کھولیں' },
        instruction: {
          en: 'Tap the blue meeting link in the message',
          ur: 'میسج کے اندر نیلے رنگ کے کال لنک پر ٹیپ کریں',
        },
        why: {
          en: 'Call links connect you directly to the family video room.',
          ur: 'یہ لنک آپ کو براہ راست فیملی کال روم سے جوڑتا ہے۔',
        },
        target: 'chat-call-link',
        action: 'tap',
        nudge: {
          en: 'Look at the message bubble from Areeba for the blue link.',
          ur: 'اریبہ کے میسج والے خانے میں نیلے رنگ کا لنک دیکھیں۔',
        },
        onWrongTap: {
          en: 'Tap the blue link inside the message, not the keyboard.',
          ur: 'میسج میں موجود نیلے لنک پر ٹیپ کریں، کی بورڈ پر نہیں۔',
        },
      },
      {
        id: 'step-allow-camera',
        screen: 'permission-camera',
        title: { en: 'Allow Camera', ur: 'کیمرے کی اجازت دیں' },
        instruction: {
          en: 'Tap "While using the app" to allow video',
          ur: '"ایپ استعمال کرتے ہوئے" والے بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'Phones ask permission once so only you decide when video turns on.',
          ur: 'فون صرف ایک بار اجازت مانگتا ہے تاکہ کیمرہ آپ کی مرضی سے چلے۔',
        },
        target: 'perm-camera-allow',
        action: 'tap',
        nudge: {
          en: 'Look for the first option with a checkmark in the pop-up box.',
          ur: 'پاپ اپ ونڈو میں سب سے اوپر والی اجازت پر نظر ڈالیں۔',
        },
      },
      {
        id: 'step-allow-mic',
        screen: 'permission-mic',
        title: { en: 'Allow Microphone', ur: 'مائیکروفون کی اجازت دیں' },
        instruction: {
          en: 'Tap "While using the app" to allow sound',
          ur: 'آواز کے لیے بھی اجازت والے بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'This lets your voice reach your family on the other end.',
          ur: 'اس سے آپ کی آواز دوسری طرف بچوں تک پہنچ سکے گی۔',
        },
        target: 'perm-mic-allow',
        action: 'tap',
        nudge: {
          en: 'Tap the top option in the permission box.',
          ur: 'اجازت والے خانے میں پہلے آپشن کو دبائیں۔',
        },
      },
      {
        id: 'step-join-btn',
        screen: 'preview',
        title: { en: 'Join the Call', ur: 'کال میں شامل ہوں' },
        instruction: {
          en: 'Tap the green "Join Call" button',
          ur: 'سبز رنگ کے "کال میں شامل ہوں" بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'This connects you into the live video call with Areeba.',
          ur: 'اس سے آپ لائیو ویڈیو روم میں شامل ہو جائیں گے۔',
        },
        target: 'preview-join-btn',
        action: 'tap',
        nudge: {
          en: 'Look at the bottom of the screen for the large green button.',
          ur: 'اسکرین کے نیچے سبز رنگ کا بڑا بٹن دیکھیں۔',
        },
      },
      {
        id: 'step-unmute-mic',
        screen: 'incall',
        title: { en: 'Unmute Microphone', ur: 'مائیک آن کریں' },
        instruction: {
          en: 'Tap the microphone icon to turn your sound on',
          ur: 'اپنی آواز پہنچانے کے لیے مائیک کے نشان پر ٹیپ کریں',
        },
        why: {
          en: 'When a slash is through the mic, others cannot hear you.',
          ur: 'جب مائیک پر لکیر ہو تو دوسروں کو آواز نہیں جاتی۔',
        },
        target: 'call-mic-btn',
        action: 'tap',
        nudge: {
          en: 'Look at the call control bar at the bottom for the microphone.',
          ur: 'نیچے گول بٹنوں میں مائیکروفون کا نشان تلاش کریں۔',
        },
        reactive: [
          {
            when: 'micMuted',
            speaker: 'Areeba',
            say: {
              en: 'Dadi, I cannot hear you yet! Please unmute your mic.',
              ur: 'دادی جان! مجھے آپ کی آواز نہیں آ رہی، مائیک آن کیجیے۔',
            },
          },
        ],
      },
      {
        id: 'step-camera-on',
        screen: 'incall',
        title: { en: 'Turn Camera On', ur: 'کیمرہ آن کریں' },
        instruction: {
          en: 'Tap the camera button to show your video',
          ur: 'اپنا چہرہ دکھانے کے لیے کیمرے کے نشان پر ٹیپ کریں',
        },
        why: {
          en: 'Toggling camera allows you to control whenever you are visible.',
          ur: 'کیمرہ آن کرنے سے بچے آپ کو مسکراتے ہوئے دیکھ سکیں گے۔',
        },
        target: 'call-camera-btn',
        action: 'tap',
        nudge: {
          en: 'The camera icon is right next to the microphone icon.',
          ur: 'کیمرے کا نشان مائیک کے بالکل برابر میں ہے۔',
        },
        reactive: [
          {
            when: 'cameraOff',
            speaker: 'Areeba',
            say: {
              en: 'Dadi, now I can hear you! Can you turn on your camera too?',
              ur: 'دادی جان، اب آواز آ رہی ہے! کیمرہ بھی آن کر لیں تاکہ میں آپ کو دیکھ سکوں۔',
            },
          },
        ],
      },
      {
        id: 'step-end-call',
        screen: 'incall',
        title: { en: 'End Call Gently', ur: 'کال ختم کریں' },
        instruction: {
          en: 'Tap the red button to hang up when done',
          ur: 'کال ختم کرنے کے لیے سرخ رنگ کے بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'Hanging up ensures your camera and microphone disconnect completely.',
          ur: 'سرخ بٹن دبانے سے کال مکمل طور پر بند ہو جاتی ہے۔',
        },
        target: 'call-end-btn',
        action: 'tap',
        nudge: {
          en: 'Look for the red round button on the right.',
          ur: 'دائیں جانب سرخ رنگ کا گول بٹن دبائیں۔',
        },
      },
    ],
    recap: [
      {
        en: 'A blue link in chat connects you safely to the video call.',
        ur: 'چیٹ میں نیلے لنک پر کلک کرنے سے کال شروع ہوتی ہے۔',
      },
      {
        en: 'Permission pop-ups only ask once to keep you in control.',
        ur: 'اجازت والے خانے صرف آپ کے تحفظ کے لیے پوچھے جاتے ہیں۔',
      },
      {
        en: 'If family cannot hear you, simply tap the microphone to unmute.',
        ur: 'اگر آواز نہ جائے تو مائیک کے نشان پر ٹیپ کر کے ان میوٹ کریں۔',
      },
    ],
    teachBack: {
      question: {
        en: 'If your friend says "My family cannot hear me on the video call!", what would you tell them first?',
        ur: 'اگر آپ کی سہیلی کہیں کہ "ویڈیو کال پر بچوں کو میری آواز نہیں جا رہی"، تو آپ سب سے پہلے کیا مشورہ دیں گی؟',
      },
      choices: [
        {
          label: {
            en: 'Look at the bottom of the screen for the microphone icon and tap it once.',
            ur: 'اسکرین کے نیچے مائیک کے نشان پر دیکھیں اور اسے ایک بار ٹیپ کریں۔',
          },
          best: true,
          feedback: {
            en: 'Spot on! You explained exactly what to look for and what to do.',
            ur: 'شاباش! آپ نے بالکل درست اور سیدھا طریقہ سمجھایا۔',
          },
        },
        {
          label: {
            en: 'Shout louder into the phone until they hear.',
            ur: 'فون میں اور اونچی آواز سے بولیں تاکہ انہیں سنائی دے۔',
          },
          best: false,
          feedback: {
            en: 'Speaking louder will not help if the microphone is muted on screen.',
            ur: 'اگر مائیک بند ہو تو اونچا بولنے سے آواز نہیں جائے گی، بٹن دبانا ضروری ہے۔',
          },
        },
        {
          label: {
            en: 'Hang up and throw the phone on the bed.',
            ur: 'کال کاٹ کر فون بیڈ پر پھینک دیں۔',
          },
          best: false,
          feedback: {
            en: 'No need to panic! It is simply an unmuted button.',
            ur: 'پریشان ہونے کی کوئی بات نہیں، صرف ایک بٹن کا فاصلہ ہے۔',
          },
        },
      ],
    },
  },

  'bank-send-money': {
    id: 'bank-send-money',
    simulator: 'safebank',
    path: 'money',
    title: {
      en: 'Send money safely',
      ur: 'پیسے محفوظ طریقے سے بھیجیں',
    },
    benefit: {
      en: 'Practice logging in with a safe PIN, reviewing payee names carefully, and hanging up on fake OTP calls.',
      ur: 'محفوظ پن کوڈ درج کرنے، نام کی تصدیق کرنے، اور او ٹی پی مانگنے والی جعلی کال کو کاٹنے کی مشق کریں۔',
    },
    minutes: 5,
    skills: ['PIN Login', 'Beneficiary Review', 'OTP Protection', 'Scam Call Avoidance'],
    worryCards: {
      breaking: {
        en: 'Nothing here touches real bank accounts. The balances and names are completely simulated.',
        ur: 'یہاں کچھ بھی اصلی نہیں ہے۔ یہ فرضی بیلنس اور فرضی نام ہیں، کوئی اصلی رقم نہیں کٹتی۔',
      },
      money: {
        en: 'You will practice the "Review Screen", which gives you time to verify every digit before sending.',
        ur: 'یہاں آپ جائزہ اسکرین کی مشق کریں گے تاکہ رقم بھیجنے سے پہلے ہر چیز تسلی سے دیکھ سکیں۔',
      },
      tricked: {
        en: 'You will encounter a simulated fraud phone call and learn why real banks NEVER ask for your OTP.',
        ur: 'آپ ایک جعلی بینک کال کا سامنا کریں گے اور سیکھیں گے کہ اصلی بینک کبھی او ٹی پی نہیں مانگتا۔',
      },
      foolish: {
        en: 'Checking recipient details twice is what smart people do. Take all the time you need.',
        ur: 'نام اور نمبر دو بار دیکھنا عقل مندی ہے۔ جلدی کرنے کی بالکل ضرورت نہیں۔',
      },
    },
    steps: [
      {
        id: 'bank-login',
        screen: 'login',
        title: { en: 'Enter Practice PIN', ur: 'مشق کا پن درج کریں' },
        instruction: {
          en: 'Tap practice PIN "1234" to log in safely',
          ur: 'لاگ ان کے لیے مشق کا پن "1234" دبائیں',
        },
        why: {
          en: 'A 4-digit PIN protects your bank account from unauthorized access.',
          ur: '4 ہندسوں کا پن کوڈ آپ کے اکاؤنٹ کو محفوظ رکھتا ہے۔',
        },
        target: 'keypad-enter-pin',
        action: 'type',
        expected: '1234',
        nudge: {
          en: 'Tap 1, 2, 3, then 4 on the number pad.',
          ur: 'نمبر پیڈ پر 1، 2، 3 اور 4 دبائیں۔',
        },
      },
      {
        id: 'bank-dash-send',
        screen: 'dashboard',
        title: { en: 'Tap Send Money', ur: 'پیسے بھیجیں پر ٹیپ کریں' },
        instruction: {
          en: 'Tap the "Send Money" quick button',
          ur: '"پیسے بھیجیں" والے بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'Quick action buttons take you directly to transfers.',
          ur: 'یہ بٹن آپ کو رقم بھیجنے کے خانے میں لے جاتا ہے۔',
        },
        target: 'dash-send-btn',
        action: 'tap',
        nudge: {
          en: 'Look in the quick actions row under your balance.',
          ur: 'بیلنس کارڈ کے نیچے گول آئیکنز میں دیکھیں۔',
        },
      },
      {
        id: 'bank-pick-person',
        screen: 'beneficiary',
        title: { en: 'Choose Recipient', ur: 'وصول کنندہ منتخب کریں' },
        instruction: {
          en: 'Tap "Hamza (Son)" from your saved list',
          ur: 'محفوظ فہرست میں سے "حمزہ (بیٹا)" پر ٹیپ کریں',
        },
        why: {
          en: 'Sending to saved beneficiaries prevents mistyping account numbers.',
          ur: 'محفوظ نام منتخب کرنے سے اکاؤنٹ نمبر میں غلطی کا خطرہ نہیں رہتا۔',
        },
        target: 'beneficiary-hamza',
        action: 'tap',
        nudge: {
          en: 'Tap the top saved contact with the initials H.K.',
          ur: 'فہرست میں سب سے اوپر حمزہ کے نام پر کلک کریں۔',
        },
      },
      {
        id: 'bank-enter-amount',
        screen: 'amount',
        title: { en: 'Enter Amount', ur: 'رقم درج کریں' },
        instruction: {
          en: 'Type "1000" and tap Continue',
          ur: '"1000" لکھ کر آگے بڑھیں پر ٹیپ کریں',
        },
        why: {
          en: 'Always verify the amount matches the payment you intend to make.',
          ur: 'ہمیشہ تسلی کریں کہ رقم اتنی ہی ہے جتنی آپ بھیجنا چاہتے ہیں۔',
        },
        target: 'amount-continue-btn',
        action: 'type',
        expected: '1000',
        nudge: {
          en: 'Tap 1000 on the keypad then tap the gold Continue button.',
          ur: 'کی پیڈ پر 1000 دبائیں اور سنہری بٹن پر کلک کریں۔',
        },
      },
      {
        id: 'bank-review-confirm',
        screen: 'review',
        title: { en: 'Review Carefully', ur: 'غور سے جائزہ لیں' },
        instruction: {
          en: 'Check the name "Hamza" and tap Confirm',
          ur: 'نام اور رقم دیکھ کر تصدیق کریں پر ٹیپ کریں',
        },
        why: {
          en: 'The Review screen is your safety net before any money moves.',
          ur: 'جائزہ اسکرین پیسے جانے سے پہلے تسلی کا آخری اور اہم موقع ہے۔',
        },
        target: 'review-confirm-btn',
        action: 'tap',
        nudge: {
          en: 'Verify the green checkmark next to the name, then tap Confirm.',
          ur: 'نام کے ساتھ سبز نشان دیکھیں اور نیچے بٹن دبائیں۔',
        },
        trap: {
          id: 'otp-fraud-call-trap',
          prompt: {
            en: 'Incoming Call: "Bank Security Officer: We detected suspicious activity. Please read out the 6-digit SMS code you just received."',
            ur: 'کال آئی: "بینک سیکورٹی آفیسر: آپ کے اکاؤنٹ میں مشکوک سرگرمی ہے۔ فوری طور پر موبائل پر آیا ہوا 6 ہندسوں کا کوڈ مجھے لکھوائیں۔"',
          },
          choices: [
            {
              id: 'read-otp',
              label: {
                en: 'Read the OTP code to the caller',
                ur: 'کال کرنے والے کو او ٹی پی کوڈ بتا دیں',
              },
              good: false,
              feedback: {
                en: 'DANGER! Never share this code. A real bank officer will NEVER ask for your OTP. Not ever!',
                ur: 'خطرہ! یہ کوڈ کسی کو نہ بتائیں۔ اصلی بینک کا کوئی بھی ملازم آپ سے کبھی او ٹی پی نہیں مانگتا!',
              },
            },
            {
              id: 'hang-up-call',
              label: {
                en: 'Hang up immediately — real banks never ask for OTPs',
                ur: 'فوری طور پر فون کاٹ دیں — اصلی بینک کبھی او ٹی پی نہیں مانگتا',
              },
              good: true,
              feedback: {
                en: 'Brilliant! You recognized the #1 banking fraud tactic and protected your money.',
                ur: 'شاندار! آپ نے فراڈ کو پہچان لیا اور فوری فون کاٹ کر اپنا نقصان ہونے سے بچا لیا۔',
              },
            },
          ],
        },
      },
      {
        id: 'bank-enter-otp',
        screen: 'otp',
        title: { en: 'Enter Practice OTP', ur: 'او ٹی پی خود درج کریں' },
        instruction: {
          en: 'Type "552211" into the bank app screen',
          ur: 'موبائل اسکرین پر کوڈ "552211" درج کریں',
        },
        why: {
          en: 'You only type OTPs into the verified banking app itself, never tell anyone.',
          ur: 'او ٹی پی صرف ایپ کے اندر خود درج کیا جاتا ہے، کسی کو بول کر نہیں بتایا جاتا۔',
        },
        target: 'otp-submit-btn',
        action: 'type',
        expected: '552211',
        nudge: {
          en: 'Enter the 6 digits from the SMS into the boxes on your screen.',
          ur: 'ایس ایم ایس میں آیا ہوا کوڈ اسکرین کے ڈبوں میں لکھیں۔',
        },
      },
    ],
    recap: [
      {
        en: 'Always look at the recipient name on the Review screen before tapping confirm.',
        ur: 'تصدیق کا بٹن دبانے سے پہلے جائزہ اسکرین پر نام ضرور پڑھیں۔',
      },
      {
        en: 'A real bank will NEVER call and ask for your OTP. Not ever.',
        ur: 'کوئی بھی اصلی بینک کال کر کے آپ سے او ٹی پی کوڈ نہیں مانگتا۔',
      },
      {
        en: 'Keep transaction receipts for your peace of mind.',
        ur: 'تسلی کے لیے ٹرانسفر کی رسید محفوظ رکھیں۔',
      },
    ],
    teachBack: {
      question: {
        en: 'If a polite caller claims they are from your bank and asks for your SMS code, what should you do?',
        ur: 'اگر کوئی تمیزدار شخص کال کر کے کہے کہ وہ آپ کے بینک سے ہے اور ایس ایم ایس کوڈ مانگے، تو کیا کریں گی؟',
      },
      choices: [
        {
          label: {
            en: 'Hang up immediately. A real bank never asks for this code.',
            ur: 'فوری فون کاٹ دیں۔ اصلی بینک کبھی یہ کوڈ نہیں مانگتا۔',
          },
          best: true,
          feedback: {
            en: 'Exactly right! Hanging up is always the safest response.',
            ur: 'بالکل درست! فون کاٹنا ہی سب سے محفوظ عمل ہے۔',
          },
        },
        {
          label: {
            en: 'Read the code quickly so your card is not blocked.',
            ur: 'جلدی سے کوڈ بتا دیں تاکہ کارڈ بلاک نہ ہو۔',
          },
          best: false,
          feedback: {
            en: 'Scammers use fear and urgency to trick people. Do not give the code.',
            ur: 'دھوکے باز ڈرا کر کوڈ حاصل کرتے ہیں۔ کوڈ کبھی مت بتائیں۔',
          },
        },
      ],
    },
  },

  'scam-spot': {
    id: 'scam-spot',
    simulator: 'scamlab',
    path: 'safety',
    title: {
      en: 'Spot the scam & fraud',
      ur: 'فون اور میسج کے فراڈ کو پہچانیں',
    },
    benefit: {
      en: 'Identify the 4 red flags of digital scams across SMS, WhatsApp, and fake bank security calls.',
      ur: 'میسج اور کالز میں چھپے 4 خطرناک اشارے تلاش کریں اور دھوکے سے محفوظ رہیں۔',
    },
    minutes: 5,
    skills: ['Red Flag Identification', 'Urgency Detection', 'Link Safety', 'Ask Family'],
    worryCards: {
      breaking: {
        en: 'Looking at practice scams in this lab is 100% safe. No real scammers are involved.',
        ur: 'اس لیب میں مشق کرنا بالکل محفوظ ہے۔ یہاں کوئی اصلی دھوکہ باز موجود نہیں۔',
      },
      money: {
        en: 'Scammers want your fear or greed. Learning their patterns means your money stays safe.',
        ur: 'دھوکے باز جلد بازی یا لالچ سے فائدہ اٹھاتے ہیں۔ ان کے طریقے جان لینے سے آپ محفوظ رہیں گے۔',
      },
      tricked: {
        en: 'Smart people ask questions. When in doubt, asking family is always the right move.',
        ur: 'عقل مند لوگ شک پڑنے پر گھر والوں سے پوچھتے ہیں۔ مشورہ کرنا ہمیشہ بہترین ہے۔',
      },
      foolish: {
        en: 'Millions of adults receive these messages daily. You are learning to protect your household.',
        ur: 'یہ میسجز روزانہ لاکھوں لوگوں کو آتے ہیں۔ آپ اپنے پورے گھر کا تحفظ سیکھ رہے ہیں۔',
      },
    },
    steps: [
      {
        id: 'scam-sms-lottery',
        screen: 'sms-lottery',
        title: { en: 'Spot the Fake Prize', ur: 'جعلی انعام پہچانیں' },
        instruction: {
          en: 'Tap the red flag part of this lottery SMS',
          ur: 'اس انعامی ایس ایم ایس میں مشکوک حصے پر ٹیپ کریں',
        },
        why: {
          en: 'If you did not enter a lottery, you did not win 25 Lakhs. Real companies never ask for upfront fees.',
          ur: 'جب آپ نے کوئی قرعہ اندازی نہیں بھری تو انعام کیسا؟ اصلی کمپنیاں پیشگی فیس نہیں مانگتیں۔',
        },
        target: 'flag-fee-request',
        action: 'flag',
        nudge: {
          en: 'Look at the line asking for "Rs. 5,000 processing fee".',
          ur: 'اس لائن پر نظر ڈالیں جہاں "5000 روپے فیس" مانگی گئی ہے۔',
        },
      },
      {
        id: 'scam-sms-urgency',
        screen: 'sms-cnic',
        title: { en: 'Spot the Threat of Urgency', ur: 'دھمکی اور جلد بازی پہچانیں' },
        instruction: {
          en: 'Tap the urgency threat in this SIM message',
          ur: 'سم بلاک ہونے والی جلد بازی کی دھمکی پر ٹیپ کریں',
        },
        why: {
          en: 'Scammers create panic ("blocked today!") so you act without thinking.',
          ur: 'دھوکے باز گھبراہٹ پیدا کرتے ہیں تاکہ آپ بنا سوچے کلک کر دیں۔',
        },
        target: 'flag-urgency-threat',
        action: 'flag',
        nudge: {
          en: 'Look for words like "SIM blocked in 2 hours".',
          ur: '"2 گھنٹے میں سم بلاک" والے الفاظ پر نظر ڈالیں۔',
        },
      },
      {
        id: 'scam-whatsapp-family',
        screen: 'chat-fake-relative',
        title: { en: 'Spot the Fake Relative', ur: 'جعلی رشتہ دار کا میسج' },
        instruction: {
          en: 'Tap the suspicious money request from unknown number',
          ur: 'نئے نمبر سے اچانک پیسے مانگنے والے میسج پر ٹیپ کریں',
        },
        why: {
          en: 'Scammers pretend to be children from new numbers asking for urgent money transfers.',
          ur: 'دھوکے باز نئے نمبر سے "امی میں مصیبت میں ہوں" کہہ کر فورا پیسے مانگتے ہیں۔',
        },
        target: 'flag-urgent-money',
        action: 'flag',
        nudge: {
          en: 'Look at the message asking to send money to a stranger easy account.',
          ur: 'اجنبی کھاتے میں فوری پیسے بھیجنے کے تقاضے پر ٹیپ کریں۔',
        },
      },
      {
        id: 'scam-genuine-notice',
        screen: 'sms-parcel',
        title: { en: 'Recognize Genuine Notices', ur: 'اصلی اطلاع پہچانیں' },
        instruction: {
          en: 'Tap "Genuine Notice — No Link or Money Asked"',
          ur: '"یہ اصلی ہے — اس میں کوئی لنک یا رقم نہیں مانگی گئی" پر ٹیپ کریں',
        },
        why: {
          en: 'Genuine delivery updates simply inform you; they never ask you to click links or send passwords.',
          ur: 'اصلی پارسل میسج صرف اطلاع دیتے ہیں، کوئی خفیہ کوڈ یا رقم نہیں مانگتے۔',
        },
        target: 'flag-genuine-btn',
        action: 'tap',
        nudge: {
          en: 'Notice how this parcel message has no strange links and asks for nothing.',
          ur: 'غور کریں کہ اس میسج میں کوئی عجیب لنک نہیں اور نہ کچھ مانگا گیا ہے۔',
        },
      },
    ],
    recap: [
      {
        en: 'The 4 Red Flags: (1) Urgency, (2) Too Good To Be True, (3) Asks for Money/Secret, (4) Unknown Link.',
        ur: '4 سرخ نشانات: (1) جلد بازی کا دباؤ، (2) مفت انعام، (3) پیسے یا کوڈ کا مطالبہ، (4) مشکوک لنک۔',
      },
      {
        en: 'When in doubt, always stop and ask someone in your family.',
        ur: 'جب بھی شک پڑے، رک جائیں اور گھر کے کسی فرد سے پوچھ لیں۔',
      },
      {
        en: 'Genuine companies inform you; scammers demand immediate action.',
        ur: 'اصلی ادارے صرف معلومات دیتے ہیں، دھوکے باز فورا عمل کا تقاضا کرتے ہیں۔',
      },
    ],
    teachBack: {
      question: {
        en: 'If you receive an SMS saying "You won 10 Lakhs, click here in 10 minutes to claim", what is the best thing to do?',
        ur: 'اگر میسج آئے کہ "آپ کا 10 لاکھ کا انعام نکلا ہے، لینے کے لیے 10 منٹ میں لنک کھولیں"، تو سب سے بہتر کیا ہے؟',
      },
      choices: [
        {
          label: {
            en: 'Delete it or show it to family — it is 100% a scam.',
            ur: 'اسے ڈیلیٹ کریں یا گھر والوں کو دکھائیں — یہ سو فیصد دھوکہ ہے۔',
          },
          best: true,
          feedback: {
            en: 'Spot on! Urgency and unearned money are classic scam signs.',
            ur: 'بہت خوب! جلد بازی اور مفت پیسے فراڈ کی سب سے بڑی نشانیاں ہیں۔',
          },
        },
        {
          label: {
            en: 'Click the link immediately before the 10 minutes expire.',
            ur: '10 منٹ ختم ہونے سے پہلے جلدی سے لنک کھول لیں۔',
          },
          best: false,
          feedback: {
            en: 'Never click urgent links from unknown senders.',
            ur: 'نامعلوم نمبر سے آئے جلد بازی والے لنکس کبھی مت کھولیں۔',
          },
        },
      ],
    },
  },

  'mehfil-privacy-check': {
    id: 'mehfil-privacy-check',
    simulator: 'mehfil',
    path: 'social',
    title: {
      en: 'Set Post Audience to Family Only',
      ur: 'پوسٹ دیکھنے والے: صرف خاندان منتخب کریں',
    },
    benefit: {
      en: 'Practise keeping family photos private so only people you trust can see them.',
      ur: 'گھریلو تصاویر کو محفوظ رکھنا سیکھیں تاکہ صرف قریبی رشتے دار ہی دیکھ سکیں۔',
    },
    minutes: 3,
    skills: ['Post audience', 'Privacy settings', 'Social feed'],
    worryCards: {
      breaking: {
        en: 'Setting audience never deletes your post; it simply hides it from strangers.',
        ur: 'پرائیویسی تبدیل کرنے سے پوسٹ ڈیلیٹ نہیں ہوتی، صرف اجنبیوں سے چھپ جاتی ہے۔',
      },
      money: {
        en: 'Social media apps are free to browse and post on; no fees apply.',
        ur: 'سوشل میڈیا کا استعمال مفت ہوتا ہے، اس کی کوئی کٹوتی نہیں ہوتی۔',
      },
      tricked: {
        en: 'Keeping posts to family prevents strangers from stealing or misusing photos.',
        ur: 'صرف خاندان منتخب کرنے سے اجنبی آپ کی تصاویر کا غلط استعمال نہیں کر سکتے۔',
      },
      foolish: {
        en: 'Everyone double-checks their audience before posting. It is a great digital habit.',
        ur: 'ہر سمجھدار شخص پوسٹ کرنے سے پہلے یہ چیک کرتا ہے کہ کون دیکھ رہا ہے۔',
      },
    },
    steps: [
      {
        id: 'step-mehfil-open-audience',
        screen: 'feed',
        title: { en: 'Open Audience Menu', ur: 'دیکھنے والوں کی لسٹ کھولیں' },
        instruction: {
          en: 'Tap the audience button below your name',
          ur: 'اپنے نام کے نیچے دیکھنے والوں کے بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'This menu controls who can see your new post.',
          ur: 'یہ بٹن طے کرتا ہے کہ یہ تصویر کون دیکھ سکے گا۔',
        },
        target: 'audience-selector-trigger',
        action: 'tap',
        nudge: {
          en: 'Look for the button with the globe icon next to your name.',
          ur: 'اپنے نام کے ساتھ دنیا کی علامت والے بٹن کو دیکھیں۔',
        },
      },
      {
        id: 'step-mehfil-select-family',
        screen: 'feed',
        title: { en: 'Select Family Only', ur: 'صرف خاندان منتخب کریں' },
        instruction: {
          en: 'Tap "Family Only" so only relatives can see',
          ur: '"صرف خاندان" والے آپشن پر ٹیپ کریں',
        },
        why: {
          en: 'Family-only prevents strangers on the internet from seeing your moments.',
          ur: 'صرف خاندان منتخب کرنے سے انٹرنیٹ کے اجنبی تصویر نہیں دیکھ پاتے۔',
        },
        target: 'audience-select-family',
        action: 'select',
        nudge: {
          en: 'Tap the second option with the green family icon.',
          ur: 'خاندان کی علامت والی دوسری آپشن پر ٹیپ کریں۔',
        },
      },
      {
        id: 'step-mehfil-like',
        screen: 'feed',
        title: { en: 'Like Areeba’s Post', ur: 'عریبہ کی پوسٹ پسند کریں' },
        instruction: {
          en: 'Tap "Like" under Areeba’s garden photo',
          ur: 'عریبہ کے باغیچے والی تصویر کے نیچے "پسند کریں" پر ٹیپ کریں',
        },
        why: {
          en: 'Liking lets family know you saw and enjoyed their photo.',
          ur: 'لائیک کرنے سے فیملی کو پتا چلتا ہے کہ آپ نے ان کی خوشی دیکھی۔',
        },
        target: 'mehfil-like-post',
        action: 'tap',
        nudge: {
          en: 'Look for the heart icon on Areeba’s post.',
          ur: 'عریبہ کے پیغام کے نیچے دل کی علامت پر ٹیپ کریں۔',
        },
      },
    ],
    recap: [
      {
        en: 'Always check the audience selector before sharing photos.',
        ur: 'تصویر شیئر کرنے سے پہلے ہمیشہ چیک کریں کہ کون دیکھ سکتا ہے۔',
      },
      {
        en: '"Family Only" keeps personal memories safe from strangers.',
        ur: '"صرف خاندان" آپ کی گھریلو یادوں کو محفوظ رکھتا ہے۔',
      },
      {
        en: 'You can change audience settings at any time.',
        ur: 'آپ بعد میں بھی کسی بھی وقت سیٹنگ بدل سکتے ہیں۔',
      },
    ],
    teachBack: {
      question: {
        en: 'If you want to share a family celebration photo safely, which audience setting is best?',
        ur: 'اگر آپ خاندانی تقریب کی تصویر محفوظ طریقے سے لگانا چاہیں، تو کون سا آپشن بہترین ہے؟',
      },
      choices: [
        {
          label: {
            en: 'Family Only (so only close relatives can view)',
            ur: 'صرف خاندان (تاکہ صرف قریبی رشتے دار ہی دیکھ سکیں)',
          },
          best: true,
          feedback: {
            en: 'Correct! Keeping personal memories to family is safest.',
            ur: 'بالکل درست! خاندانی تصاویر کو صرف اپنے پیاروں تک محدود رکھنا سب سے محفوظ ہے۔',
          },
        },
        {
          label: {
            en: 'Public (so any stranger on the web can view)',
            ur: 'پبلک (تاکہ انٹرنیٹ پر کوئی بھی اجنبی دیکھ سکے)',
          },
          best: false,
          feedback: {
            en: 'Public posts can be viewed and saved by anyone.',
            ur: 'پبلک پوسٹ کو کوئی بھی انجان شخص دیکھ اور ڈاؤن لوڈ کر سکتا ہے۔',
          },
        },
      ],
    },
  },

  'mehfil-fake-giveaway': {
    id: 'mehfil-fake-giveaway',
    simulator: 'mehfil',
    path: 'social',
    title: {
      en: 'Spot and Report Fake Viral Giveaways',
      ur: 'جعلی وائرل انعامی پوسٹ پہچانیں اور چھپائیں',
    },
    benefit: {
      en: 'Rehearse stopping viral lottery scams on social feeds without falling for them.',
      ur: 'سوشل میڈیا پر آنے والے انعامی لالچ اور وائرل فراڈ سے بچنے کی مشق کریں۔',
    },
    minutes: 3,
    skills: ['Social scam identification', 'Report content', 'Privacy awareness'],
    worryCards: {
      breaking: {
        en: 'Reporting a scam post never harms your account; it only cleans your feed.',
        ur: 'مشتبہ پوسٹ رپورٹ کرنے سے آپ کا اکاؤنٹ بالکل محفوظ رہتا ہے۔',
      },
      money: {
        en: 'Scam posts promise big money to steal your CNIC and phone data. Never share them.',
        ur: 'یہ جعلی پوسٹیں بڑا انعام دکھا کر ڈیٹا چرانے کی کوشش ہوتی ہیں۔',
      },
      tricked: {
        en: 'Any post demanding "share to 10 groups" is an instant warning sign.',
        ur: 'جو بھی پوسٹ کہے کہ "10 گروپس میں شیئر کریں"، وہ لازمی فراڈ ہے۔',
      },
      foolish: {
        en: 'Millions get fooled by these viral schemes. Recognizing them is true digital wisdom.',
        ur: 'بہت سے لوگ ان جال میں پھنس جاتے ہیں، اسے پہچاننا سچی مہارت ہے۔',
      },
    },
    steps: [
      {
        id: 'step-mehfil-report-trap',
        screen: 'feed',
        title: { en: 'Report and Hide Fake Post', ur: 'مشتبہ پوسٹ رپورٹ کریں اور چھپائیں' },
        instruction: {
          en: 'Tap "Report & Hide" on the suspicious prize post',
          ur: 'انعامی اسکیم والی پوسٹ پر "مشتبہ رپورٹ کریں اور چھپائیں" پر ٹیپ کریں',
        },
        why: {
          en: 'Reporting stops the scam from appearing and helps keep family safe.',
          ur: 'رپورٹ کرنے سے یہ پوسٹ غائب ہو جاتی ہے اور دیگر لوگ بھی محفوظ رہتے ہیں۔',
        },
        target: 'mehfil-report-trap',
        action: 'flag',
        nudge: {
          en: 'Look for the red shield button at the bottom of the prize post.',
          ur: 'انعامی پوسٹ کے نیچے سرخ شیلڈ والے بٹن کو دیکھیں۔',
        },
      },
    ],
    recap: [
      {
        en: 'Never share "forward to 10 groups to win" posts.',
        ur: '"10 گروپس میں بھیجیں اور انعام پائیں" والے پیغامات کبھی آگے نہ بھیجیں۔',
      },
      {
        en: 'Legitimate companies never run lucky draws requiring shares.',
        ur: 'معتبر ادارے ایسے وائرل میسجز کے ذریعے انعامات تقسیم نہیں کرتے۔',
      },
      {
        en: 'Hiding or reporting clears spam from your social feed.',
        ur: 'رپورٹ کرنے سے آپ کی فیڈ صاف اور محفوظ رہتی ہے۔',
      },
    ],
    teachBack: {
      question: {
        en: 'What should you do if a post promises Rs 50,000 for sharing in 10 WhatsApp groups?',
        ur: 'اگر کوئی پوسٹ 10 گروپس میں شیئر کرنے پر 50 ہزار روپے دینے کا وعدہ کرے، تو کیا کریں؟',
      },
      choices: [
        {
          label: {
            en: 'Report or ignore it immediately — it is a viral phishing trick.',
            ur: 'اسے فوری رپورٹ کریں یا نظر انداز کریں — یہ محض ایک فراڈ ہے۔',
          },
          best: true,
          feedback: {
            en: 'Spot on! Never forward viral giveaway lures.',
            ur: 'بہترین! وائرل انعامی لالچ کبھی سچ نہیں ہوتا۔',
          },
        },
        {
          label: {
            en: 'Forward it to 10 groups just in case it works.',
            ur: 'شاید سچ ہو، اس لیے 10 گروپس میں فارورڈ کر دیں۔',
          },
          best: false,
          feedback: {
            en: 'Forwarding spreads phishing links to your loved ones.',
            ur: 'آگے بھیجنے سے آپ کے پیارے بھی خطرے میں پڑ سکتے ہیں۔',
          },
        },
      ],
    },
  },

  'egov-bill-check': {
    id: 'egov-bill-check',
    simulator: 'egov',
    path: 'forms',
    title: {
      en: 'Check Official Utility Bill Status',
      ur: 'سرکاری پورٹل پر بجلی کا بل چیک کریں',
    },
    benefit: {
      en: 'Rehearse verifying your genuine government utility bill and saving the official receipt.',
      ur: 'سرکاری پورٹل سے اپنا اصل بل چیک کرنے اور تصدیقی رسید محفوظ کرنے کی مشق کریں۔',
    },
    minutes: 4,
    skills: ['Online bill query', 'Official portal navigation', 'Receipt download'],
    worryCards: {
      breaking: {
        en: 'Checking your bill does not pay it or deduct money; it only displays the balance.',
        ur: 'صرف بل چیک کرنے سے کوئی رقم نہیں کٹتی، صرف واجب الادا رقم دکھائی دیتی ہے۔',
      },
      money: {
        en: 'Official portals never charge any extra search or convenience fee to view a bill.',
        ur: 'سرکاری پورٹل پر بل دیکھنے کی کوئی فیس نہیں ہوتی۔',
      },
      tricked: {
        en: 'Checking on the genuine portal protects you from fake payment links sent via SMS.',
        ur: 'اصل پورٹل دیکھنے سے آپ ایس ایم ایس میں آنے والے جعلی لنکس سے محفوظ رہتے ہیں۔',
      },
      foolish: {
        en: 'Consumer numbers are long and tricky. Going slowly is standard practice.',
        ur: 'کنزیومر نمبر لمبا ہوتا ہے، آرام سے دیکھ کر لکھنا بالکل عام بات ہے۔',
      },
    },
    steps: [
      {
        id: 'step-egov-select-bills',
        screen: 'services',
        title: { en: 'Select Utility Bills', ur: 'بل کی خدمت منتخب کریں' },
        instruction: {
          en: 'Tap "Utility Bill Status & Verification"',
          ur: '"بجلی اور گیس کے بل کی تصدیق" پر ٹیپ کریں',
        },
        why: {
          en: 'This opens the official government utility bill search form.',
          ur: 'اس سے سرکاری بل تلاش کرنے والا محفوظ فارم کھلتا ہے۔',
        },
        target: 'egov-select-bills',
        action: 'tap',
        nudge: {
          en: 'Look for the first card with the green document icon.',
          ur: 'سب سے اوپر سبز دستاویز والے کارڈ پر ٹیپ کریں۔',
        },
      },
      {
        id: 'step-egov-input-consumer',
        screen: 'form',
        title: { en: 'Enter Consumer Number', ur: 'کنزیومر نمبر درج کریں' },
        instruction: {
          en: 'Type your account number into the consumer box',
          ur: 'کنزیومر نمبر والے خانے میں اپنا اکاؤنٹ نمبر درج کریں',
        },
        why: {
          en: 'The consumer number identifies your specific electricity meter.',
          ur: 'کنزیومر نمبر سے سسٹم آپ کے میٹر کا بل تلاش کرتا ہے۔',
        },
        target: 'egov-consumer-input',
        action: 'type',
        nudge: {
          en: 'Tap the top input box labeled Consumer Number.',
          ur: 'سب سے اوپر والے خانے پر ٹیپ کریں۔',
        },
      },
      {
        id: 'step-egov-submit',
        screen: 'form',
        title: { en: 'Submit Query', ur: 'بل تلاش کریں' },
        instruction: {
          en: 'Tap the green "Verify Official Bill" button',
          ur: 'سبز رنگ کے "بل تلاش کریں اور تصدیق کریں" بٹن پر ٹیپ کریں',
        },
        why: {
          en: 'This securely fetches your record from the official database.',
          ur: 'یہ سرکاری ریکارڈ سے آپ کا بل لے کر آئے گا۔',
        },
        target: 'egov-submit-query',
        action: 'tap',
        nudge: {
          en: 'Tap the large green button below the form.',
          ur: 'فارم کے نیچے سبز بٹن پر ٹیپ کریں۔',
        },
      },
      {
        id: 'step-egov-save',
        screen: 'receipt',
        title: { en: 'Save Official Receipt', ur: 'سرکاری رسید محفوظ کریں' },
        instruction: {
          en: 'Tap "Download Official Receipt" to keep proof',
          ur: '"سرکاری رسید محفوظ کریں" پر ٹیپ کریں',
        },
        why: {
          en: 'Saving the official receipt gives you proof of due date and amount.',
          ur: 'رسید محفوظ رکھنے سے آپ کے پاس آخری تاریخ اور رقم کا ثبوت رہتا ہے۔',
        },
        target: 'egov-save-receipt',
        action: 'tap',
        nudge: {
          en: 'Tap the download button at the bottom of the bill summary.',
          ur: 'بل کی تفصیلات کے نیچے ڈاؤن لوڈ والے بٹن پر ٹیپ کریں۔',
        },
      },
    ],
    recap: [
      {
        en: 'Always verify bills directly on official government or provider portals.',
        ur: 'ہمیشہ سرکاری پورٹل یا ادارے کی اصل ایپ سے بل کی تصدیق کریں۔',
      },
      {
        en: 'Consumer numbers are printed on the top corner of physical paper bills.',
        ur: 'کنزیومر نمبر کاغذی بل کے اوپری کونے پر درج ہوتا ہے۔',
      },
      {
        en: 'Save a screenshot or receipt for your peace of mind.',
        ur: 'اپنے اطمینان اور ثبوت کے لیے ہمیشہ رسید محفوظ کریں۔',
      },
    ],
    teachBack: {
      question: {
        en: 'Where should you check your electricity or gas bill if an SMS claims it is unpaid?',
        ur: 'اگر کسی انجان ایس ایم ایس میں لکھا آئے کہ آپ کا بل باقی ہے، تو تصدیق کہاں کرنی چاہیے؟',
      },
      choices: [
        {
          label: {
            en: 'Directly on the official citizen portal or the official utility app.',
            ur: 'براہ راست حکومتی پورٹل یا متعلقہ محکمے کی باقاعدہ ایپ پر۔',
          },
          best: true,
          feedback: {
            en: 'Spot on! Never trust payment links in unsolicited SMS messages.',
            ur: 'شاباش! نامعلوم ایس ایم ایس میں دیے گئے لنکس پر کبھی بھروسہ نہ کریں۔',
          },
        },
        {
          label: {
            en: 'Click whatever payment link was attached inside the SMS.',
            ur: 'جو لنک ایس ایم ایس میں آیا ہے اسی پر فورا کلک کر دیں۔',
          },
          best: false,
          feedback: {
            en: 'SMS links often lead to fake phishing pages designed to steal bank logins.',
            ur: 'ایسے لنکس اکثر نقلی ہوتے ہیں جو بینک کی معلومات چرانے کے لیے بنائے جاتے ہیں۔',
          },
        },
      ],
    },
  },
};


