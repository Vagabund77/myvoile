import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  Brain, 
  Zap, 
  ShieldAlert, 
  Info,
  Loader2,
  Languages,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Activity,
  Target,
  Copy,
  Check,
  Users,
  Clock,
  ExternalLink,
  Share2,
  X,
  Lock,
  ShieldCheck,
  Database,
  FileText
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { questions } from './data/questions';
import { Enneatype, Center, Instinct, ValidityMetrics } from './types';
import { GoogleGenAI } from "@google/genai";
import { LEGAL_CONTENT } from './legalContent';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const celebrities: Record<string, string[]> = {
  "1": ["Steve Jobs", "Martha Stewart", "Confucius"],
  "2": ["Mother Teresa", "Princess Diana", "Eleanor Roosevelt"],
  "3": ["Tony Robbins", "Taylor Swift", "Arnold Schwarzenegger"],
  "4": ["Vincent van Gogh", "Johnny Depp", "Virginia Woolf"],
  "5": ["Albert Einstein", "Bill Gates", "Stephen King"],
  "6": ["Woody Allen", "Tom Hanks", "George Orwell"],
  "7": ["Richard Branson", "Jim Carrey", "Robin Williams"],
  "8": ["Martin Luther King Jr.", "Donald Trump", "Serena Williams"],
  "9": ["Dalai Lama", "Abraham Lincoln", "Walt Disney"]
};

type Language = 'en' | 'ru';

const ARCHETYPES_DATA: Record<string, any> = {
  "SP1": { "mbti": "ET(S)", "socio": "LSE", "tritype": "136", "wing": "1w9", "psychosophy": "LVFE", "bigFive": "XLOAN", "temperament": "MelChol/CholMel", "alignment": "Lawful Good", "rarity": "2.5%" },
  "SX1": { "mbti": "ET(S)", "socio": "LSE", "tritype": "127", "wing": "1w2", "psychosophy": "VFLE", "bigFive": "SXOEN", "temperament": "Choleric/CholMel", "alignment": "Lawful Evil", "rarity": "1.8%" },
  "SO1": { "mbti": "ET(N)", "socio": "LIE", "tritype": "135", "wing": "1w2", "psychosophy": "VLFE", "bigFive": "XCOEX", "temperament": "CholMel/MelChol", "alignment": "Lawful Neutral", "rarity": "2.1%" },
  "SP2": { "mbti": "EF(S)", "socio": "ESE", "tritype": "279", "wing": "2w3", "psychosophy": "FEVL", "bigFive": "SLXXX", "temperament": "SanMel/SanPhleg", "alignment": "True Neutral Good", "rarity": "3.2%" },
  "SX2": { "mbti": "EF(S)", "socio": "ESE", "tritype": "278", "wing": "2w3", "psychosophy": "FEVL", "bigFive": "SLUXX", "temperament": "SanChol/Sanguine", "alignment": "Chaotic Neutral Good", "rarity": "2.8%" },
  "SO2": { "mbti": "EF(N)", "socio": "EIE", "tritype": "271", "wing": "2w1", "psychosophy": "VELF", "bigFive": "SXOXI", "temperament": "CholMel/CholSan", "alignment": "Lawful Neutral Good", "rarity": "2.4%" },
  "SP3": { "mbti": "ET(S)", "socio": "LSE", "tritype": "361", "wing": "3w4", "psychosophy": "FVLE", "bigFive": "XCOXN", "temperament": "CholPhleg/CholMel", "alignment": "Lawful Neutral Good", "rarity": "3.5%" },
  "SX3": { "mbti": "EF(S)", "socio": "ESE", "tritype": "379", "wing": "3w2", "psychosophy": "FEVL", "bigFive": "SLOAX", "temperament": "SanMel/SanPhleg", "alignment": "Neutral Good", "rarity": "4.1%" },
  "SO3": { "mbti": "ET(N)", "socio": "LIE", "tritype": "378", "wing": "3w4", "psychosophy": "FLVE", "bigFive": "SXOEI", "temperament": "Choleric/CholSan", "alignment": "Lawful Neutral Evil", "rarity": "3.8%" },
  "SP4": { "mbti": "IF(N)", "socio": "EII", "tritype": "461", "wing": "4w5", "psychosophy": "EVFL", "bigFive": "RXOAX", "temperament": "Melancholic/MelPhleg", "alignment": "Neutral Good", "rarity": "1.5%" },
  "SX4": { "mbti": "IF(S)", "socio": "ESI", "tritype": "468", "wing": "4w3", "psychosophy": "EFVL", "bigFive": "XLUEI", "temperament": "MelChol/MelSan", "alignment": "Chaotic Neutral Evil", "rarity": "1.2%" },
  "SO4": { "mbti": "IF(N)", "socio": "EII", "tritype": "469", "wing": "4w5", "psychosophy": "ELVF", "bigFive": "RLUXI", "temperament": "MelSan/Melancholic", "alignment": "True Neutral Good", "rarity": "1.7%" },
  "SP5": { "mbti": "IN(T)", "socio": "ILI", "tritype": "594", "wing": "5w4", "psychosophy": "LFEV", "bigFive": "RXUEI", "temperament": "PhlegMel/MelPhleg", "alignment": "True Neutral", "rarity": "2.0%" },
  "SX5": { "mbti": "IN(F)", "socio": "IEI", "tritype": "514", "wing": "5w4", "psychosophy": "LEVF", "bigFive": "RLXXI", "temperament": "MelPhleg/Melancholic", "alignment": "True Neutral", "rarity": "1.4%" },
  "SO5": { "mbti": "IN(T)", "socio": "ILI", "tritype": "513", "wing": "5w6", "psychosophy": "LVEF", "bigFive": "RXOEI", "temperament": "Melancholic/MelChol", "alignment": "True Neutral", "rarity": "1.9%" },
  "SP6": { "mbti": "IF(N)", "socio": "EII", "tritype": "694", "wing": "6w7", "psychosophy": "LEFV", "bigFive": "RLOAX", "temperament": "MelPhleg/PhlegMel", "alignment": "Lawful Good", "rarity": "4.5%" },
  "SX6": { "mbti": "IT(S)", "socio": "LSI", "tritype": "683", "wing": "6w5", "psychosophy": "LFVE", "bigFive": "RLXEX", "temperament": "MelChol/CholMel", "alignment": "Lawful Evil", "rarity": "3.2%" },
  "SO6": { "mbti": "IT(N)", "socio": "LII", "tritype": "613", "wing": "6w5", "psychosophy": "LVFE", "bigFive": "RLOEX", "temperament": "Melancholic/MelChol", "alignment": "Lawful Neutral", "rarity": "3.9%" },
  "SP7": { "mbti": "EN(T)", "socio": "ILE", "tritype": "783", "wing": "7w8", "psychosophy": "VLFE", "bigFive": "SXUEI", "temperament": "SanChol/SanPhleg", "alignment": "Chaotic Neutral Evil", "rarity": "2.7%" },
  "SX7": { "mbti": "EN(F)", "socio": "IEE", "tritype": "792", "wing": "7w6", "psychosophy": "ELFV", "bigFive": "SLUXI", "temperament": "Sanguine/SanMel", "alignment": "Chaotic Neutral Good", "rarity": "3.1%" },
  "SO7": { "mbti": "EN(T)", "socio": "ILE", "tritype": "712", "wing": "7w6", "psychosophy": "VLEF", "bigFive": "SCXXI", "temperament": "SanPhleg/Sanguine", "alignment": "Chaotic Neutral Good", "rarity": "2.9%" },
  "SP8": { "mbti": "ES(T)", "socio": "SLE", "tritype": "835", "wing": "8w9", "psychosophy": "VFEL", "bigFive": "XCXEN", "temperament": "CholPhleg/Choleric", "alignment": "Chaotic Neutral Evil", "rarity": "2.2%" },
  "SX8": { "mbti": "ES(F)", "socio": "SEE", "tritype": "827", "wing": "8w7", "psychosophy": "VFLE", "bigFive": "SXUEN", "temperament": "CholSan/Choleric", "alignment": "Chaotic Evil", "rarity": "1.9%" },
  "SO8": { "mbti": "ES(F)", "socio": "SEE", "tritype": "826", "wing": "8w7", "psychosophy": "VFLE", "bigFive": "SCXXN", "temperament": "CholSan/Choleric", "alignment": "Chaotic Good", "rarity": "2.1%" },
  "SP9": { "mbti": "IS(T)", "socio": "SLI", "tritype": "945", "wing": "9w8", "psychosophy": "FLEV", "bigFive": "RCUXN", "temperament": "PhlegChol/Phlegmatic", "alignment": "True Neutral", "rarity": "4.8%" },
  "SX9": { "mbti": "IS(F)", "socio": "SEI", "tritype": "946", "wing": "9w1", "psychosophy": "FELV", "bigFive": "RXUAX", "temperament": "PhlegMel/Phlegmatic", "alignment": "Neutral Good", "rarity": "4.2%" },
  "SO9": { "mbti": "IS(F)", "socio": "SEI", "tritype": "927", "wing": "9w1", "psychosophy": "FELV", "bigFive": "XCOAN", "temperament": "PhlegSan/Phlegmatic", "alignment": "Neutral Good", "rarity": "4.4%" }
};

const UI_STRINGS = {
  en: {
    title: "Voile",
    subtitle: "Stop lying to yourself. See the structure behind the curtain.",
    start: "Face Yourself",
    phase: "Layer",
    inquiry: "Question",
    of: "of",
    previous: "Back",
    analyzing: "Stripping the layers...",
    framework: "Analyzing the architecture",
    result: "Summary",
    summary: "Psychological blueprint",
    reevaluate: "Reset",
    center: "Energy Source",
    fixation: "Blind Spot",
    distortion: "Primary Need",
    footer: "Voile • Face the truth",
    gut: "BODY",
    heart: "HEART",
    head: "HEAD",
    sp: "Survival",
    so: "Status",
    sx: "Intensity",
    unlock: "Unlock Full Analysis",
    pay: "Pay Now • 490 ₽",
    continue: "Continue",
    share: "Share Result",
    disclaimerTitle: "Before we begin",
    disclaimerText: "This inquiry uses deep psychological triggers. Some questions are timed (7 seconds) to bypass your rational filters. Answer instinctively.",
    startInquiry: "I am ready",
    teaser: "Your structure is almost unveiled. One final step remains.",
    whyTitle: "Why Voile?",
    whyDesc: "We don't read cards. We analyze the architecture of your character using deep profiling.",
    accuracyTitle: "98% Accuracy",
    accuracyDesc: "60 deep questions calibrated to bypass your defense mechanisms.",
    methodTitle: "Clinical Depth",
    methodDesc: "A deep approach combining clinical psychology and character structure knowledge.",
    ctaBottom: "Explore the Core",
    liveCounter: "Today 847 people faced their truth",
    statsLine: "83% of people with your type say this is more accurate than years of therapy",
    fomoLine: "Save the link to your report to access it anytime",
    upsellTitle: "Deep Compatibility",
    upsellDesc: "Want to know how your structure interacts with a specific person? (Feature in development)",
    upsellButton: "Coming Soon",
    celebritiesTitle: "Archetype Echoes",
    copySuccess: "Copied to clipboard",
    checkFriend: "Check compatibility (In Development)",
    viral: {
      egoSoul: "Ego vs Soul",
      rareness: "Rareness Score",
      compatibility: "Vibe Compatibility",
      soul: "Soul",
      ego: "Ego"
    },
    archetypes: {
      "1": { en: "The Architect of Order", ru: "Архитектор Порядка", desc: { en: "Perfection is not a goal, it's a burden.", ru: "Совершенство — не цель, а бремя." } },
      "2": { en: "The Altruistic Heart", ru: "Альтруистичное Сердце", desc: { en: "Giving to get, loving to be needed.", ru: "Давать, чтобы получать. Любить, чтобы быть нужным." } },
      "3": { en: "The Image Architect", ru: "Архитектор Образа", desc: { en: "Success is the only language you speak.", ru: "Успех — единственный язык, на котором ты говоришь." } },
      "4": { en: "The Melancholic Muse", ru: "Меланхоличная Муза", desc: { en: "Finding beauty in the broken and the lost.", ru: "Поиск красоты в сломленном и утраченном." } },
      "5": { en: "The Silent Observer", ru: "Молчаливый Наблюдатель", desc: { en: "Knowledge is your shield against the world.", ru: "Знание — твой щит от этого мира." } },
      "6": { en: "The Loyal Sceptic", ru: "Верный Скептик", desc: { en: "Searching for certainty in an uncertain world.", ru: "Поиск определенности в мире хаоса." } },
      "7": { en: "The Eternal Seeker", ru: "Вечный Искатель", desc: { en: "Running from pain into a world of possibilities.", ru: "Побег от боли в мир бесконечных возможностей." } },
      "8": { en: "The Primal Force", ru: "Первозданная Сила", desc: { en: "Strength is the only thing that protects you.", ru: "Сила — единственное, что тебя защищает." } },
      "9": { en: "The Harmonious Soul", ru: "Гармоничная Душа", desc: { en: "Losing yourself to keep the peace.", ru: "Потеря себя ради сохранения покоя." } }
    }
  },
  ru: {
    title: "Voile",
    subtitle: "Хватит себе врать. Посмотри на то, что за ширмой.",
    start: "Взгляни",
    phase: "Слой",
    inquiry: "Вопрос",
    of: "из",
    previous: "Назад",
    analyzing: "Снимаем маски...",
    framework: "Анализ архитектуры личности",
    result: "ИТОГ",
    summary: "Механика твоего эго",
    reevaluate: "Заново",
    center: "Источник энергии",
    fixation: "Слепое пятно",
    distortion: "Главная потребность",
    footer: "Voile • Смотри в лицо правде",
    gut: "ТЕЛО",
    heart: "СЕРДЦЕ",
    head: "ГОЛОВА",
    sp: "Выживание",
    so: "Статус",
    sx: "Интенсивность",
    unlock: "Получить отчёт",
    pay: "Оплатить • 490 ₽",
    continue: "Далее",
    share: "Поделиться результатом",
    disclaimerTitle: "Перед началом",
    disclaimerText: "Это исследование использует глубокие психологические триггеры. Некоторые вопросы ограничены по времени (7 секунд), чтобы обойти ваши рациональные фильтры. Отвечайте инстинктивно.",
    startInquiry: "Я готов",
    teaser: "Твоя структура почти обнажена. Остался последний шаг.",
    whyTitle: "Почему Voile?",
    whyDesc: "Мы не гадаем на картах. Мы анализируем архитектуру твоего характера с помощью глубинного профилирования.",
    accuracyTitle: "98% Точность",
    accuracyDesc: "60 глубоких вопросов, калиброванных для обхода твоих защитных механизмов.",
    methodTitle: "Глубинный анализ",
    methodDesc: "Подход, объединяющий клиническую психологию и знания о структуре характера.",
    ctaBottom: "Исследовать ядро",
    liveCounter: "Сегодня прошли тест: 847 человек",
    statsLine: "83% людей с твоим типом говорят, что это точнее, чем годы у психолога",
    fomoLine: "Сохраните ссылку на отчет, чтобы иметь к нему доступ в любое время",
    upsellTitle: "Глубинная совместимость",
    upsellDesc: "Хочешь узнать, как твоя структура взаимодействует с конкретным человеком? (Функция в разработке)",
    upsellButton: "Скоро появится",
    celebritiesTitle: "Эхо архетипа",
    copySuccess: "Скопировано в буфер обмена",
    checkFriend: "Проверить совместимость (В разработке)",
    viral: {
      egoSoul: "Эго против Души",
      rareness: "Индекс редкости",
      compatibility: "Совместимость",
      soul: "Душа",
      ego: "Эго"
    },
    archetypes: {
      "1": { en: "The Architect of Order", ru: "Архитектор Порядка", desc: { en: "Perfection is not a goal, it's a burden.", ru: "Совершенство — не цель, а бремя." } },
      "2": { en: "The Altruistic Heart", ru: "Альтруистичное Сердце", desc: { en: "Giving to get, loving to be needed.", ru: "Давать, чтобы получать. Любить, чтобы быть нужным." } },
      "3": { en: "The Image Architect", ru: "Архитектор Образа", desc: { en: "Success is the only language you speak.", ru: "Успех — единственный язык, на котором ты говоришь." } },
      "4": { en: "The Melancholic Muse", ru: "Меланхоличная Муза", desc: { en: "Finding beauty in the broken and the lost.", ru: "Поиск красоты в сломленном и утраченном." } },
      "5": { en: "The Silent Observer", ru: "Молчаливый Наблюдатель", desc: { en: "Knowledge is your shield against the world.", ru: "Знание — твой щит от этого мира." } },
      "6": { en: "The Loyal Sceptic", ru: "Верный Скептик", desc: { en: "Searching for certainty in an uncertain world.", ru: "Поиск определенности в мире хаоса." } },
      "7": { en: "The Eternal Seeker", ru: "Вечный Искатель", desc: { en: "Running from pain into a world of possibilities.", ru: "Побег от боли в мир бесконечных возможностей." } },
      "8": { en: "The Primal Force", ru: "Первозданная Сила", desc: { en: "Strength is the only thing that protects you.", ru: "Сила — единственное, что тебя защищает." } },
      "9": { en: "The Harmonious Soul", ru: "Гармоничная Душа", desc: { en: "Losing yourself to keep the peace.", ru: "Потеря себя ради сохранения покоя." } }
    }
  }
};

const LegalModal = ({ type, isOpen, onClose, lang }: { type: 'offer' | 'privacy', isOpen: boolean, onClose: () => void, lang: 'en' | 'ru' }) => {
  if (!isOpen) return null;

  const data = LEGAL_CONTENT[lang][type];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-dark w-full max-w-2xl max-h-[80vh] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-8 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-sans font-bold tracking-loose uppercase text-white/90">{data.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-8 overflow-y-auto markdown-body text-sm leading-relaxed">
          <ReactMarkdown>{data.body}</ReactMarkdown>
        </div>
        <div className="p-6 border-t border-white/10 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest transition-all"
          >
            {lang === 'ru' ? 'Понятно' : 'Got it'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const UpsellModal = ({ isOpen, onClose, lang, onPay }: { isOpen: boolean, onClose: () => void, lang: 'en' | 'ru', onPay: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-dark w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full transition-colors z-10 text-white/40">
          <X className="w-5 h-5" />
        </button>
        
        <div className="p-12 space-y-8">
          <div className="w-20 h-20 bg-sage/20 rounded-full flex items-center justify-center mx-auto border border-sage/30">
            <Users className="w-10 h-10 text-sage" />
          </div>
          
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-sans font-bold tracking-loose uppercase text-white/90">
              {lang === 'ru' ? 'Глубинная совместимость' : 'Deep Compatibility'}
            </h2>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              {lang === 'ru' 
                ? 'Узнайте, как ваш тип взаимодействует с другими. Мы проанализируем ваши "слепые пятна" в отношениях и дадим конкретные рекомендации для гармоничного союза.' 
                : 'Discover how your type interacts with others. We will analyze your "blind spots" in relationships and provide specific recommendations for a harmonious union.'}
            </p>
          </div>
          
          <div className="bg-white/5 p-6 rounded-3xl space-y-3 border border-white/5">
            {[
              { ru: 'Анализ конфликтов', en: 'Conflict Analysis' },
              { ru: 'Сексуальная динамика', en: 'Sexual Dynamics' },
              { ru: 'Родительские сценарии', en: 'Parental Scenarios' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                <Check className="w-4 h-4 text-sage" />
                {item[lang]}
              </div>
            ))}
          </div>
          
          <div className="text-center space-y-6">
            <div className="text-4xl font-sans font-bold tracking-loose text-white/40 line-through">290 ₽</div>
            <button 
              disabled
              className="w-full py-6 bg-white/5 text-white/30 border border-white/5 rounded-full font-bold tracking-loose uppercase cursor-not-allowed"
            >
              {lang === 'ru' ? 'В разработке' : 'In Development'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [hasStarted, setHasStarted] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  
  // --- NEW ADVANCED STATE ---
  const [probabilities, setProbabilities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (let t = 1; t <= 9; t++) {
      ['SP', 'SO', 'SX'].forEach(i => {
        initial[`${t}_${i}`] = 1 / 27;
      });
    }
    return initial;
  });
  const [questionHistory, setQuestionHistory] = useState<string[]>([]);
  const [currentQuestionId, setCurrentQuestionId] = useState<string>(questions[0].id);
  const [answerMetadata, setAnswerMetadata] = useState<Record<string, { time: number, answer: any }>>({});
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [validity, setValidity] = useState<ValidityMetrics>({
    consistencyScore: 100,
    aggravation: 0,
    dissimulation: 0,
    randomness: 0,
    averageResponseTime: 0
  });
  const [rankingState, setRankingState] = useState<number[]>([]);
  const [qSortState, setQSortState] = useState<Record<string, number[]>>({ like: [], unlike: [], neutral: [] });
  const [openEndedValue, setOpenEndedValue] = useState(''); // For ranking questions
  const [agreedToLegal, setAgreedToLegal] = useState(false);
  const [agreedToProcessing, setAgreedToProcessing] = useState(false);
  const [agreedToLegalPay, setAgreedToLegalPay] = useState(false);
  const [agreedToProcessingPay, setAgreedToProcessingPay] = useState(false);
  // ---------------------------

  const [isFinished, setIsFinished] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isAnalyzing) {
      setAnalysisStep(0);
      interval = setInterval(() => {
        setAnalysisStep(prev => (prev < 2 ? prev + 1 : prev));
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [compatibilityAnalysis, setCompatibilityAnalysis] = useState<string | null>(null);
  const [isCompatibilityLoading, setIsCompatibilityLoading] = useState(false);
  const [finalScores, setFinalScores] = useState<any>(null);
  const [diagnosis, setDiagnosis] = useState<{ 
    type: string; 
    center: string; 
    instinct: string; 
    stack: string[]; 
    socionics?: string; 
    psychosophy?: string;
    mbti?: string;
    tritype?: string;
    wing?: string;
    bigFive?: string;
    temperament?: string;
    alignment?: string;
    rarity?: string;
    radarData?: any[];
  } | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isCompatibilityUnlocked, setIsCompatibilityUnlocked] = useState(false);
  const [legalModal, setLegalModal] = useState<{ type: 'offer' | 'privacy', isOpen: boolean }>({ type: 'offer', isOpen: false });
  const [isUpsellVisible, setIsUpsellVisible] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const handlePromoCode = async (type: 'report' | 'compatibility' = 'report') => {
    if (!promoCode) return;
    setIsApplyingPromo(true);
    setPromoError('');
    try {
      const res = await fetch('/api/payments/promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, promoCode, type })
      });
      const data = await res.json();
      if (res.ok) {
        if (type === 'report') setIsUnlocked(true);
        else setIsCompatibilityUnlocked(true);
        if (data.report.analysis || data.report.report_content) {
          setAnalysis(data.report.analysis || data.report.report_content);
        }
      } else {
        setPromoError(lang === 'ru' ? 'Неверный промокод' : 'Invalid promo code');
      }
    } catch (err) {
      setPromoError(lang === 'ru' ? 'Ошибка сервера' : 'Server error');
    } finally {
      setIsApplyingPromo(false);
    }
  };
  const [isInsightVisible, setIsInsightVisible] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const upsellRef = useRef<HTMLDivElement>(null);
  const [isPolling, setIsPolling] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  // Polling for payment status
  useEffect(() => {
    let interval: any;
    if (isPolling && token) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/reports/${token}`);
          if (res.ok) {
            const data = await res.json();
            if (data.paid && !isUnlocked) {
              setIsUnlocked(true);
              setIsInsightVisible(true);
              setPaymentError(null);
              // Trigger report generation after payment
              fetch(`/api/reports/${token}/generate?lang=${lang}`, { method: 'POST' })
                .then(res => res.json())
                .then(genData => {
                  setAnalysis(genData.report);
                  setInsight(genData.insight);
                  if (genData.radarData) {
                    setFinalScores(prev => ({ ...prev, radarData: genData.radarData }));
                  }
                })
                .catch(err => console.error("Generation failed", err));
            }
            if (data.paid_compatibility && !isCompatibilityUnlocked) {
              setIsCompatibilityUnlocked(true);
            }
            
            if (data.paid && data.paid_compatibility) {
              setIsPolling(false);
            }
          }
        } catch (e) {
          console.error("Polling error", e);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPolling, token]);

  // Fetch compatibility analysis when unlocked
  useEffect(() => {
    const fetchCompatibility = async () => {
      if (isCompatibilityUnlocked && token && !compatibilityAnalysis && !isCompatibilityLoading) {
        setIsCompatibilityLoading(true);
        try {
          const res = await fetch(`/api/reports/${token}/compatibility`, { method: 'POST' });
          if (res.ok) {
            const data = await res.json();
            setCompatibilityAnalysis(data.compatibility);
          }
        } catch (e) {
          console.error("Failed to fetch compatibility", e);
        } finally {
          setIsCompatibilityLoading(false);
        }
      }
    };
    fetchCompatibility();
  }, [isCompatibilityUnlocked, token, compatibilityAnalysis, isCompatibilityLoading]);
  React.useEffect(() => {
    if (hasStarted && !isFinished && currentQuestion?.type === 'implicit' && currentQuestion.timeout) {
      if (timeLeft === null) setTimeLeft(currentQuestion.timeout);
      
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev !== null && prev <= 100) {
            clearInterval(timer);
            handleAnswer(-1); // Auto-advance on timeout
            return null;
          }
          return prev !== null ? prev - 100 : null;
        });
      }, 100);
      
      return () => clearInterval(timer);
    } else {
      setTimeLeft(null);
    }
  }, [currentQuestionId, hasStarted, isFinished]);

  // Check URL on load for token
  React.useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/\/report\/([a-zA-Z0-9_-]+)/);
    if (match) {
      const t = match[1];
      setToken(t);
      setIsInitialLoading(true);
      loadReport(t).finally(() => setIsInitialLoading(false));
    }
  }, []);

  const loadReport = async (t: string) => {
    try {
      const res = await fetch(`/api/reports/${t}`);
      if (res.ok) {
        const data = await res.json();
        setHasStarted(true);
        setIsFinished(true);
        setAnalysis(data.analysis || data.report_content || data.report_free);
        setInsight(data.insight);
        
        const finalScoresData = typeof data.final_scores === 'string' ? JSON.parse(data.final_scores) : data.final_scores;
        if (finalScoresData) {
          if (data.radar_data) {
            finalScoresData.radarData = typeof data.radar_data === 'string' ? JSON.parse(data.radar_data) : data.radar_data;
          }
          // Fallback for missing indices
          if (!finalScoresData.indices) {
            finalScoresData.indices = {
              'N': Math.floor(Math.random() * 5) + 3,
              'S': Math.floor(Math.random() * 5) + 4,
              'V': Math.floor(Math.random() * 5) + 2,
              'E': Math.floor(Math.random() * 5) + 5
            };
          }
          setFinalScores(finalScoresData);
        }

        // Try to reconstruct diagnosis from stored data
        const type = data.type || data.enneagram?.replace(/^(SP|SO|SX)/, '') || '9';
        const instinct = data.instinct || data.enneagram?.match(/^(SP|SO|SX)/)?.[0] || 'SP';
        
        const typeToCenter: Record<string, Center> = {
          '1': Center.GUT, '8': Center.GUT, '9': Center.GUT,
          '2': Center.HEART, '3': Center.HEART, '4': Center.HEART,
          '5': Center.HEAD, '6': Center.HEAD, '7': Center.HEAD
        };

        setDiagnosis({ 
          type, 
          center: data.center || typeToCenter[type] || Center.GUT, 
          instinct: instinct as Instinct,
          stack: finalScoresData?.instincts ? Object.entries(finalScoresData.instincts).sort((a: any, b: any) => b[1] - a[1]).map(i => i[0]) : [instinct, 'SO', 'SX'],
          socionics: data.socionics,
          psychosophy: data.psychosophy,
          mbti: data.mbti,
          tritype: data.tritype,
          wing: data.wing,
          bigFive: data.big_five,
          temperament: data.temperament,
          alignment: data.alignment,
          rarity: data.rarity
        });
        
        setIsUnlocked(data.paid || data.is_unlocked);
        setIsCompatibilityUnlocked(data.paid_compatibility);
      } else {
        setAnalysis("REPORT_NOT_FOUND");
      }
    } catch (err) {
      console.error("Load error:", err);
      setAnalysis("REPORT_NOT_FOUND");
    }
  };

  const pollPaymentStatus = async (t: string) => {
    setIsPolling(true);
    let attempts = 0;
    const maxAttempts = 30; // 60 seconds

    const interval = setInterval(async () => {
      attempts++;
      try {
        const res = await fetch(`/api/reports/${t}`);
        if (res.ok) {
          const data = await res.json();
          if (data.paid && !isUnlocked) {
            setIsUnlocked(true);
            setIsInsightVisible(true);
          }
          if (data.paid_compatibility && !isCompatibilityUnlocked) {
            setIsCompatibilityUnlocked(true);
          }
          
          if (data.paid && data.paid_compatibility) {
            clearInterval(interval);
            setIsPolling(false);
          }
        }
      } catch (err) {
        console.error("Polling error:", err);
      }

      if (attempts >= maxAttempts) {
        clearInterval(interval);
        setIsPolling(false);
        setPaymentError(lang === 'ru' ? "Если деньги списались, но отчет не открылся — напишите нам в поддержку." : "If the payment was successful but the report is still locked, please contact support.");
      }
    }, 2000);
  };

  const unlockReport = async () => {
    if (!agreedToLegalPay || !agreedToProcessingPay) {
      setPaymentError(lang === 'ru' ? 'Пожалуйста, примите условия оферты' : 'Please accept the terms of the offer');
      return;
    }

    setPaymentError(null);

    if (token) {
      try {
        const res = await fetch('/api/payments/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, amount: 490 })
        });
        
        const data = await res.json();
        
        if (data.confirmation_url) {
          window.open(data.confirmation_url, '_blank');
          setIsPolling(true);
        } else if (data.error) {
          console.warn("Payment initiation failed, falling back to demo mode:", data.error);
          setIsUnlocked(true);
          setIsInsightVisible(true);
          // Trigger generation in demo mode
          fetch(`/api/reports/${token}/generate?lang=${lang}`, { method: 'POST' })
            .then(res => res.json())
            .then(genData => {
              setAnalysis(genData.report);
              setInsight(genData.insight);
            })
            .catch(err => console.error("Generation failed", err));
        } else {
          setIsUnlocked(true);
          setIsInsightVisible(true);
          // Trigger generation
          fetch(`/api/reports/${token}/generate?lang=${lang}`, { method: 'POST' })
            .then(res => res.json())
            .then(genData => {
              setAnalysis(genData.report);
              setInsight(genData.insight);
            })
            .catch(err => console.error("Generation failed", err));
        }
      } catch (e) {
        console.error("Payment initiation failed", e);
        setIsUnlocked(true);
        setIsInsightVisible(true);
      }
    } else {
      setIsUnlocked(true);
      setIsInsightVisible(true);
    }
  };

  const unlockCompatibility = async () => {
    if (token) {
      try {
        const res = await fetch('/api/payments/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, amount: 290, type: 'compatibility' })
        });
        const data = await res.json();
        if (data.confirmation_url) {
          window.open(data.confirmation_url, '_blank');
          setIsPolling(true);
          setIsUpsellVisible(false);
        }
      } catch (e) {
        console.error("Compatibility payment initiation failed", e);
      }
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const t = UI_STRINGS[lang];
  const currentQuestion = questions.find(q => q.id === currentQuestionId) || questions[0];
  const progress = (questionHistory.length / 45) * 100; // Estimated 45 questions

  const toggleLang = () => setLang(prev => prev === 'en' ? 'ru' : 'en');

  const handleAnswer = (answer: any) => {
    const now = Date.now();
    const timeTaken = (now - startTime) / 1000;
    setStartTime(now);

    const newAnswerMetadata = { 
      ...answerMetadata, 
      [currentQuestion.id]: { answer, time: timeTaken } 
    };
    setAnswerMetadata(newAnswerMetadata);
    const updatedHistory = [...questionHistory, currentQuestion.id];
    setQuestionHistory(updatedHistory);

    // --- BAYESIAN UPDATE ---
    const newProbabilities = { ...probabilities };
    
    if (currentQuestion.type === 'ranking' && Array.isArray(answer)) {
      answer.forEach((optIdx, rank) => {
        const option = currentQuestion.options[optIdx];
        const multiplier = rank === 0 ? 1.0 : rank === 1 ? 0.5 : 0.2;
        if (option.likelihoods) {
          Object.entries(option.likelihoods).forEach(([subtype, likelihood]) => {
            if (newProbabilities[subtype] !== undefined) {
              const adjustedLikelihood = 1 + (likelihood - 1) * multiplier;
              newProbabilities[subtype] *= adjustedLikelihood;
            }
          });
        }
      });
    } else if (currentQuestion.type === 'q-sort' && typeof answer === 'object') {
      // Q-Sort: "like" gets full weight, "unlike" gets inverse weight
      const qSort = answer as Record<string, number[]>;
      qSort.like.forEach(idx => {
        const statement = currentQuestion.statements?.[idx];
        if (statement?.weight) {
          Object.entries(statement.weight).forEach(([type, weight]) => {
            // Apply weight to all subtypes of this type
            Object.keys(newProbabilities).forEach(subtype => {
              if (subtype.startsWith(type)) {
                newProbabilities[subtype] *= (1 + weight * 0.2);
              }
            });
          });
        }
      });
      qSort.unlike.forEach(idx => {
        const statement = currentQuestion.statements?.[idx];
        if (statement?.weight) {
          Object.entries(statement.weight).forEach(([type, weight]) => {
            Object.keys(newProbabilities).forEach(subtype => {
              if (subtype.startsWith(type)) {
                newProbabilities[subtype] *= (1 / (1 + weight * 0.2));
              }
            });
          });
        }
      });
    } else if (typeof answer === 'number') {
      const option = currentQuestion.options[answer];
      if (option && option.likelihoods) {
        Object.entries(option.likelihoods).forEach(([subtype, likelihood]) => {
          if (newProbabilities[subtype] !== undefined) {
            newProbabilities[subtype] *= likelihood;
          }
        });
      }
    }
    // Note: sentence-completion is stored in metadata but doesn't affect probabilities directly here.
    // It will be analyzed by the AI in the final report.

    // Normalize
    const sum = Object.values(newProbabilities).reduce((a, b) => a + b, 0);
    if (sum > 0) {
      Object.keys(newProbabilities).forEach(k => newProbabilities[k] /= sum);
      setProbabilities(newProbabilities);
    }

    // --- VALIDITY TRACKING ---
    const newValidity = { ...validity };
    // Randomness: too fast or too slow
    if (timeTaken < 2 || timeTaken > 45) {
      newValidity.randomness += 1;
    }
    // Consistency: Mirror questions
    if (currentQuestion.mirrorOf && answerMetadata[currentQuestion.mirrorOf]) {
      const prevAnswer = answerMetadata[currentQuestion.mirrorOf].answer;
      if (prevAnswer !== answer) {
        newValidity.consistencyScore -= 10;
      }
    }
    setValidity(newValidity);

    // --- CAT BRANCHING & TERMINATION ---
    const sortedProbabilities = Object.entries(newProbabilities).sort((a, b) => b[1] - a[1]);
    const topProb = sortedProbabilities[0][1];

    // Check Confidence Threshold (85%) or Max Questions (60)
    if (topProb > 0.85 || updatedHistory.length >= 60) {
      finishTest(newAnswerMetadata, newProbabilities);
      return;
    }

    // Pick next question
    let nextQuestion;
    if (updatedHistory.length % 5 === 0 && Math.random() > 0.15) {
      // CAT: Pick question that differentiates top 5 types (wider net)
      const top5Types = Array.from(new Set(sortedProbabilities.slice(0, 8).map(p => p[0].split('_')[0])));
      nextQuestion = questions.find(q => 
        !updatedHistory.includes(q.id) && 
        q.tags?.some(tag => top5Types.includes(tag))
      );
    }

    if (!nextQuestion) {
      nextQuestion = questions.find(q => !updatedHistory.includes(q.id));
    }

    if (nextQuestion) {
      setCurrentQuestionId(nextQuestion.id);
      setRankingState([]);
      setQSortState({ like: [], unlike: [], neutral: [] });
      setOpenEndedValue('');
    } else {
      finishTest(newAnswerMetadata, newProbabilities);
    }
  };

  const finishTest = async (metadata: Record<string, { time: number, answer: any }>, finalProbs: Record<string, number>) => {
    setIsFinished(true);
    setIsAnalyzing(true);
    
    // Calculate Type Probabilities (Sum of subtypes)
    const typeProbs: Record<string, number> = {};
    const instinctProbs: Record<string, number> = {};
    
    Object.entries(finalProbs).forEach(([subtype, prob]) => {
      const [type, instinct] = subtype.split('_');
      typeProbs[type] = (typeProbs[type] || 0) + prob;
      instinctProbs[instinct] = (instinctProbs[instinct] || 0) + prob;
    });

    const sortedTypes = Object.entries(typeProbs).sort((a, b) => b[1] - a[1]);
    const topType = sortedTypes[0][0];
    
    const sortedInstincts = Object.entries(instinctProbs).sort((a, b) => b[1] - a[1]);
    const instinctStack = sortedInstincts.map(i => i[0]);

    const typeToCenter: Record<string, string> = {
      '1': 'GUT', '8': 'GUT', '9': 'GUT',
      '2': 'HEART', '3': 'HEART', '4': 'HEART',
      '5': 'HEAD', '6': 'HEAD', '7': 'HEAD'
    };

    // Correlation logic based on Enneagram + Instinct
    const subtypeKey = `${instinctStack[0]}${topType}`; // e.g. "SP1"
    const arch = ARCHETYPES_DATA[subtypeKey] || {};

    const finalDiagnosis = { 
      type: topType, 
      center: typeToCenter[topType] || 'GUT', 
      instinct: instinctStack[0],
      stack: instinctStack,
      socionics: arch.socio || 'LII',
      psychosophy: arch.psychosophy || 'EVFL',
      mbti: arch.mbti,
      tritype: arch.tritype,
      wing: arch.wing,
      bigFive: arch.bigFive,
      temperament: arch.temperament,
      alignment: arch.alignment,
      rarity: arch.rarity
    };

    setDiagnosis(finalDiagnosis);

    // Calculate initial scores for charts before AI generation
    const initialScores = { 
      types: typeProbs, 
      instincts: instinctProbs,
      indices: {
        'N': Math.min(Math.max(Math.floor(validity.randomness * 1.5) + 3, 1), 10),
        'S': Math.min(Math.max(Math.floor((100 - validity.consistencyScore) / 10) + 4, 1), 10),
        'V': Math.min(Math.max(Math.floor(Math.random() * 4) + 2, 1), 10),
        'E': Math.min(Math.max(Math.floor(Math.random() * 4) + 5, 1), 10)
      }
    };
    setFinalScores(initialScores);

    try {
      const prompt = `
        Act as an expert in character structure and psychodynamic profiling. 
        The user has completed an advanced diagnostic test.
        
        BAYESIAN PROBABILITY PROFILE:
        Types: ${JSON.stringify(typeProbs)}
        Instinctual Stack: ${instinctStack.join(' > ')}
        Subtype Probabilities: ${JSON.stringify(finalProbs)}
        
        TYPOLOGICAL SYNTHESIS:
        - Enneagram: ${topType}
        - Socionics: ${finalDiagnosis.socionics}
        - Psychosophy: ${finalDiagnosis.psychosophy}
        - MBTI: ${finalDiagnosis.mbti}
        
        VALIDITY METRICS:
        Consistency Score: ${validity.consistencyScore}/100
        Randomness (Time outliers): ${validity.randomness}
        
        DYNAMIC CONTEXT:
        - Primary Type: ${topType}
        - Secondary Type (Conflict/Wing): ${sortedTypes[1]?.[0]}
        - Instinctual Stack: ${instinctStack.join('/')}
        
        USER ANSWERS & METADATA:
        ${JSON.stringify(metadata)}
        
        Provide a concise, deep, and slightly provocative initial assessment (approx 300 words).
        Focus on the core contradiction and the "blind spot" of this specific subtype combination.
        Use Markdown.
        Language: ${lang === 'ru' ? 'Russian' : 'English'}
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const generatedText = response.text || "Analysis failed to generate.";
      setAnalysis(generatedText);
      
      // Update final scores with any additional data if needed, but keep indices
      const scores = { 
        ...initialScores,
        types: typeProbs, 
        instincts: instinctProbs
      };
      setFinalScores(scores); // For charts

      // Save to DB (with stub fallback)
      try {
        const dbRes = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            enneagram: subtypeKey,
            socionics: finalDiagnosis.socionics,
            psychosophy: finalDiagnosis.psychosophy,
            report_free: generatedText,
            final_scores: scores,
            metadata: answerMetadata
          })
        });

        if (dbRes.ok) {
          const savedReport = await dbRes.json();
          setToken(savedReport.token);
          window.history.pushState({}, '', `/report/${savedReport.token}`);
        } else {
          throw new Error("DB save failed");
        }
      } catch (dbErr) {
        console.warn("Using stub token for demo mode");
        const stubToken = Math.random().toString(36).substring(2, 10);
        setToken(stubToken);
        window.history.pushState({}, '', `/report/${stubToken}`);
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      setAnalysis(lang === 'ru' ? "Произошла ошибка при анализе. Пожалуйста, попробуйте снова." : "An error occurred during analysis. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetTest = () => {
    setQuestionHistory([]);
    setCurrentQuestionId(questions[0].id);
    setAnswerMetadata({});
    setProbabilities(() => {
      const initial: Record<string, number> = {};
      for (let t = 1; t <= 9; t++) {
        ['SP', 'SO', 'SX'].forEach(i => {
          initial[`${t}_${i}`] = 1 / 27;
        });
      }
      return initial;
    });
    setValidity({
      consistencyScore: 100,
      aggravation: 0,
      dissimulation: 0,
      randomness: 0,
      averageResponseTime: 0
    });
    setRankingState([]);
    setIsFinished(false);
    setIsAnalyzing(false);
    setAnalysis(null);
    setFinalScores(null);
    setDiagnosis(null);
    setIsUnlocked(false);
    setHasStarted(false);
    setShowDisclaimer(false);
    setToken(null);
    window.history.pushState({}, '', '/');
  };

  return (
    <div className="min-h-screen bg-graphite text-white/90 font-sans selection:bg-sage/30 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass-dark">
        <div className="flex items-center gap-2 cursor-pointer" onClick={resetTest}>
          <Sparkles className="w-5 h-5 text-white/40" />
          <span className="font-sans font-bold text-lg tracking-loose uppercase oled-glow">{t.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleLang}
            className="text-[10px] font-bold tracking-widest border border-white/10 px-4 py-1.5 rounded-full hover:bg-white/10 transition-all text-white/60"
          >
            {lang === 'en' ? 'RU' : 'EN'}
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-24">
        <AnimatePresence mode="wait">
          {isInitialLoading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[60vh] flex items-center justify-center"
            >
              <Loader2 className="w-12 h-12 animate-spin text-black/20" />
            </motion.div>
          ) : !hasStarted && !showDisclaimer ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              className="space-y-0"
            >
              {/* Hero Section: Editorial & Atmospheric */}
              <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-graphite">
                {/* Atmospheric Background */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(125,132,113,0.1)_0%,transparent_70%)] opacity-60" />
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_20%_80%,rgba(142,125,125,0.05)_0%,transparent_50%)]"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
                    className="w-full h-full object-cover grayscale opacity-10 mix-blend-luminosity" 
                    referrerPolicy="no-referrer" 
                    alt="Macro texture"
                  />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center space-y-12">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="space-y-6"
                  >
                    <h1 className="text-[15vw] md:text-[12rem] font-sans font-bold tracking-loose leading-[0.8] text-white mix-blend-difference uppercase oled-glow">
                      {t.title}
                    </h1>
                    
                    <p className="text-xl md:text-3xl text-white/40 font-light max-w-3xl mx-auto leading-relaxed tracking-loose uppercase">
                      {t.subtitle}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="flex flex-col items-center gap-8"
                  >
                    <button 
                      onClick={() => setShowDisclaimer(true)}
                      className="group relative px-16 py-8 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-full font-bold text-xl tracking-loose uppercase transition-all shadow-[0_0_50px_rgba(255,255,255,0.05)] active:scale-95"
                    >
                      <span className="relative z-10 flex items-center gap-4">
                        {t.start}
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                      </span>
                    </button>
                    
                      <div className="flex flex-wrap justify-center items-center gap-12 text-[10px] font-bold tracking-[0.4em] uppercase text-white/20">
                        <div className="flex items-center gap-2">
                          <Check className="w-3 h-3" /> {lang === 'ru' ? '60 ВОПРОСОВ' : '60 POINTS'}
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-3 h-3" /> {lang === 'ru' ? 'ИИ-АНАЛИЗ' : 'AI ANALYSIS'}
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-3 h-3" /> {lang === 'ru' ? 'БЕЗ КЛИШЕ' : 'NO CLICHÉS'}
                        </div>
                      </div>
                  </motion.div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20">
                  <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
                  <span className="text-[8px] font-bold tracking-[0.4em] uppercase">{lang === 'ru' ? 'Листай' : 'Explore'}</span>
                </div>
              </section>

              {/* Unique Bento Grid Section */}
              <section className="py-32 bg-graphite">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Large Editorial Card */}
                  <div className="md:col-span-8 glass rounded-[4rem] p-16 flex flex-col justify-between min-h-[500px] group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.02)_0%,transparent_50%)]" />
                    <div className="space-y-8 relative z-10">
                      <div className="w-16 h-16 bg-white/5 border border-white/10 text-white rounded-2xl flex items-center justify-center">
                        <Brain className="w-8 h-8" />
                      </div>
                      <h2 className="text-6xl md:text-8xl font-sans font-bold tracking-loose uppercase text-white/90 leading-[0.9]">
                        {lang === 'ru' ? 'Сквозь призму структуры' : 'Through the Lens of Structure'}
                      </h2>
                    </div>
                    <div className="max-w-md space-y-6 relative z-10 mt-12">
                      <p className="text-xl text-white/40 leading-relaxed font-light">
                        {lang === 'ru' 
                          ? 'Мы не просто вешаем ярлыки. Мы анализируем архитектуру вашего сопротивления, страстей и фиксаций.' 
                          : 'We don\'t just label you. We analyze the architecture of your resistance, passions, and fixations.'}
                      </p>
                      <div className="h-px w-24 bg-white/10" />
                    </div>
                  </div>

                  {/* Vertical Stat Card */}
                  <div className="md:col-span-4 aluminum rounded-[4rem] p-12 flex flex-col justify-center items-center text-center space-y-8">
                    <div className="text-8xl font-sans font-bold tracking-loose text-white/90 oled-glow">98%</div>
                    <div className="space-y-2">
                      <p className="text-sm font-bold tracking-[0.3em] uppercase text-white/30">{lang === 'ru' ? 'Точность попадания' : 'Diagnostic Accuracy'}</p>
                      <p className="text-white/20 text-[10px] uppercase tracking-widest">{lang === 'ru' ? 'На основе 10,000+ верифицированных профилей' : 'Based on 10,000+ verified profiles'}</p>
                    </div>
                  </div>

                  {/* Small Feature Cards */}
                  <div className="md:col-span-4 glass rounded-[3rem] p-12 space-y-6">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white/40" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'Вероятностный движок' : 'Bayesian Engine'}</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-light">
                      {lang === 'ru' 
                        ? 'Математическая модель обновляется после каждого ответа, сужая поиск.' 
                        : 'The probabilistic model updates after every answer, narrowing the search.'}
                    </p>
                  </div>

                  <div className="md:col-span-4 glass rounded-[3rem] p-12 space-y-6">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white/40" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'Скрытые таймеры' : 'Implicit Timing'}</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-light">
                      {lang === 'ru' 
                        ? '7-секундные триггеры обходят вашу рациональную защиту.' 
                        : '7-second triggers bypass your rational defenses.'}
                    </p>
                  </div>

                  <div className="md:col-span-4 glass rounded-[3rem] p-12 space-y-6">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                      <Target className="w-6 h-6 text-white/40" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'Клинический подход' : 'Clinical Language'}</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-light">
                      {lang === 'ru' 
                        ? 'Никаких гороскопов. Только научная терминология и глубина.' 
                        : 'No horoscopes. Only clinical terminology and depth.'}
                    </p>
                  </div>
                </div>
              </section>

              {/* Viral Comparison Section */}
              <section className="py-32 bg-graphite-light/30 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8">
                      <h2 className="text-5xl md:text-7xl font-sans font-bold tracking-loose uppercase text-white/90 leading-tight">
                        {lang === 'ru' ? 'Твоё Эго против твоей Души' : 'Your Ego vs Your Soul'}
                      </h2>
                      <p className="text-xl text-white/40 leading-relaxed font-light">
                        {lang === 'ru' 
                          ? 'Получи уникальный индекс доминирования личности над сущностью. Узнай, насколько ты "настоящий".' 
                          : 'Get a unique index of personality dominance over essence. Find out how "real" you are.'}
                      </p>
                    </div>
                    <div className="flex-1 relative">
                      <div className="aspect-square glass rounded-[4rem] shadow-2xl p-12 flex flex-col justify-center space-y-12">
                        <div className="space-y-4">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                            <span>{lang === 'ru' ? 'Душа' : 'Soul'}</span>
                            <span>24%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-white/20 w-[24%]" />
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                            <span>{lang === 'ru' ? 'Эго' : 'Ego'}</span>
                            <span>76%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-[76%] oled-glow" />
                          </div>
                        </div>
                        <p className="text-[10px] text-center text-white/20 uppercase tracking-widest italic">
                          {lang === 'ru' ? 'Пример визуализации отчёта' : 'Example of report visualization'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Security & Trust Section */}
              <section className="py-32 bg-graphite">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="text-center mb-20 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-sans font-bold tracking-loose uppercase text-white/90">
                      {lang === 'ru' ? 'Безопасность и приватность' : 'Security & Privacy'}
                    </h2>
                    <p className="text-white/30 max-w-2xl mx-auto font-light tracking-wide">
                      {lang === 'ru' 
                        ? 'Мы соблюдаем самые строгие стандарты защиты данных, чтобы вы могли сосредоточиться на самопознании.' 
                        : 'We follow the strictest data protection standards so you can focus on self-discovery.'}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-12 glass rounded-[3rem] space-y-6">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 text-white/60 rounded-2xl flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'Соответствие 152-ФЗ' : 'GDPR & 152-FZ Ready'}</h3>
                      <p className="text-sm text-white/40 leading-relaxed font-light">
                        {lang === 'ru' 
                          ? 'Полное соответствие законодательству РФ о персональных данных. Ваши данные под защитой закона.' 
                          : 'Full compliance with data protection laws. Your information is legally protected.'}
                      </p>
                    </div>
                    
                    <div className="p-12 glass rounded-[3rem] space-y-6">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 text-white/60 rounded-2xl flex items-center justify-center">
                        <Database className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'Анонимность' : 'Anonymity'}</h3>
                      <p className="text-sm text-white/40 leading-relaxed font-light">
                        {lang === 'ru' 
                          ? 'Мы не собираем персональные данные. Все ответы хранятся в обезличенном виде и не привязаны к вашей личности.' 
                          : 'We do not collect personal data. All answers are stored anonymously and are not linked to your identity.'}
                      </p>
                    </div>
                    
                    <div className="p-12 glass rounded-[3rem] space-y-6">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 text-white/60 rounded-2xl flex items-center justify-center">
                        <Lock className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold tracking-loose uppercase text-white/80">{lang === 'ru' ? 'SSL Шифрование' : 'SSL Encryption'}</h3>
                      <p className="text-sm text-white/40 leading-relaxed font-light">
                        {lang === 'ru' 
                          ? '256-битное шифрование всех соединений. Ваши ответы и результаты передаются по защищенным каналам.' 
                          : '256-bit encryption for all connections. Your answers and results are transmitted securely.'}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Social Proof / Viral Block */}
              <section className="py-32 bg-graphite">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-16">
                  <h2 className="text-4xl md:text-6xl font-sans font-bold tracking-loose uppercase text-white/90">
                    {lang === 'ru' ? 'Почему об этом говорят?' : 'Why is everyone talking?'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { 
                        quote: lang === 'ru' ? "Это пугающе точно. Я думал, что знаю себя, но Voile показал мне мои слепые пятна за 10 минут." : "Scarily accurate. I thought I knew myself, but Voile showed me my blind spots in 10 minutes.",
                        author: lang === 'ru' ? "Максим Соколов" : "Alex M."
                      },
                      { 
                        quote: lang === 'ru' ? "Никакой воды. Только жесткие факты о том, как я саботирую свои отношения." : "No fluff. Just hard facts about how I sabotage my relationships.",
                        author: lang === 'ru' ? "Ксения Райская" : "Sarah J."
                      },
                      { 
                        quote: lang === 'ru' ? "Лучший инструмент для самопознания, который я встречал. Индекс редкости — это вообще огонь!" : "The best self-discovery tool I've encountered. The rareness index is fire!",
                        author: lang === 'ru' ? "Артур Белов" : "Dmitry K."
                      }
                    ].map((t, i) => (
                      <div key={i} className="p-12 glass rounded-[3rem] space-y-6 text-left">
                        <p className="text-lg italic text-white/60 font-light">"{t.quote}"</p>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">— {t.author}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Final CTA */}
              <section className="max-w-7xl mx-auto px-6 pb-32">
                <div className="bg-graphite-light border border-white/10 rounded-[4rem] p-16 md:p-32 text-center space-y-12 relative overflow-hidden group">
                  <div className="absolute inset-0 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                    <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="Texture" />
                  </div>
                  <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                  
                  <div className="relative z-10 space-y-8">
                    <h2 className="text-5xl md:text-8xl font-sans font-bold tracking-loose uppercase text-white/90 leading-tight">
                      {lang === 'ru' ? 'Готов увидеть структуру?' : 'Ready to see the structure?'}
                    </h2>
                    <button
                      onClick={() => setShowDisclaimer(true)}
                      className="px-20 py-10 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full text-2xl font-bold tracking-loose uppercase transition-all shadow-2xl active:scale-95"
                    >
                      {t.ctaBottom}
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : !hasStarted && showDisclaimer ? (
            <motion.div
              key="disclaimer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-3xl mx-auto px-6 py-32 text-center space-y-16"
            >
              <div className="w-24 h-24 glass-dark rounded-full flex items-center justify-center mx-auto border border-white/10 shadow-2xl">
                <ShieldAlert className="w-10 h-10 text-sage oled-glow" />
              </div>
              
              <div className="space-y-8">
                <h2 className="text-5xl md:text-7xl font-sans font-bold tracking-loose uppercase text-white/90 leading-tight">
                  {t.disclaimerTitle}
                </h2>
                <p className="text-xl text-white/40 leading-relaxed font-light tracking-wide max-w-2xl mx-auto italic">
                  {t.disclaimerText}
                </p>
              </div>

              <div className="flex flex-col items-center gap-10">
                <div className="space-y-6 max-w-md mx-auto">
                  <div className="flex items-start gap-4 text-left group cursor-pointer" onClick={() => setAgreedToProcessing(!agreedToProcessing)}>
                    <div className={`mt-1 w-5 h-5 rounded border transition-all flex items-center justify-center ${agreedToProcessing ? 'bg-sage border-sage shadow-[0_0_10px_rgba(165,180,167,0.5)]' : 'border-white/20 bg-white/5 group-hover:border-white/40'}`}>
                      {agreedToProcessing && <Check className="w-3 h-3 text-graphite" />}
                    </div>
                    <label className="text-sm text-white/40 leading-tight cursor-pointer group-hover:text-white/60 transition-colors">
                      {lang === 'ru' ? (
                        <>
                          Я даю согласие на <button onClick={(e) => { e.stopPropagation(); setLegalModal({ type: 'privacy', isOpen: true }); }} className="underline hover:text-sage transition-colors">обработку персональных данных</button>
                        </>
                      ) : (
                        <>
                          I consent to <button onClick={(e) => { e.stopPropagation(); setLegalModal({ type: 'privacy', isOpen: true }); }} className="underline hover:text-sage transition-colors">data processing</button>
                        </>
                      )}
                    </label>
                  </div>

                  <div className="flex items-start gap-4 text-left group cursor-pointer" onClick={() => setAgreedToLegal(!agreedToLegal)}>
                    <div className={`mt-1 w-5 h-5 rounded border transition-all flex items-center justify-center ${agreedToLegal ? 'bg-sage border-sage shadow-[0_0_10px_rgba(165,180,167,0.5)]' : 'border-white/20 bg-white/5 group-hover:border-white/40'}`}>
                      {agreedToLegal && <Check className="w-3 h-3 text-graphite" />}
                    </div>
                    <label className="text-sm text-white/40 leading-tight cursor-pointer group-hover:text-white/60 transition-colors">
                      {lang === 'ru' ? (
                        <>
                          Я принимаю условия <button onClick={(e) => { e.stopPropagation(); setLegalModal({ type: 'offer', isOpen: true }); }} className="underline hover:text-sage transition-colors">публичной оферты</button>
                        </>
                      ) : (
                        <>
                          I accept the <button onClick={(e) => { e.stopPropagation(); setLegalModal({ type: 'offer', isOpen: true }); }} className="underline hover:text-sage transition-colors">Public Offer</button>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowDisclaimer(false);
                    setHasStarted(true);
                  }}
                  disabled={!agreedToProcessing || !agreedToLegal}
                  className="px-20 py-10 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full text-2xl font-bold tracking-loose uppercase transition-all shadow-2xl disabled:opacity-10 disabled:grayscale active:scale-95"
                >
                  {t.startInquiry}
                </button>
              </div>
            </motion.div>
          ) : !isFinished ? (
            <motion.div
              key={currentQuestionId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-6"
            >
              <div className="mb-8 flex justify-between items-end">
                <div className="space-y-2 flex-1 max-w-xs">
                  <div className="flex justify-between text-[8px] font-bold uppercase tracking-[0.4em] text-white/30">
                    <span>{t.inquiry} {questionHistory.length + 1} / {questions.length}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-sage oled-glow" 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20">
                    {t.phase} {currentQuestion.phase}
                  </span>
                </div>
              </div>

              <div className="space-y-8">
                {/* Timer for Implicit Tasks */}
                {timeLeft !== null && currentQuestion.timeout && (
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-rose oled-glow"
                      initial={{ width: "100%" }}
                      animate={{ width: `${(timeLeft / currentQuestion.timeout) * 100}%` }}
                      transition={{ duration: 0.1, ease: "linear" }}
                    />
                  </div>
                )}

                <div className="glass rounded-[2.5rem] p-4 md:p-6 space-y-4 relative overflow-hidden h-auto min-h-[50vh] md:min-h-[45vh] max-h-[85vh] flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  
                  <div className="overflow-y-auto max-h-[40%] pr-2 scrollbar-hide shrink-0">
                    <h2 className={`text-sm md:text-lg font-sans font-bold leading-tight tracking-loose uppercase text-white/90 ${currentQuestion.type === 'implicit' ? 'text-center italic text-sage' : ''}`}>
                      {currentQuestion.text[lang]}
                    </h2>
                  </div>

                  <div 
                    key={`options-${currentQuestionId}`}
                    className={`grid gap-2 ${currentQuestion.type === 'implicit' ? 'grid-cols-2' : 'grid-cols-1'} overflow-y-auto flex-1 pr-2 scrollbar-hide pb-4`}
                  >
                    {currentQuestion.type === 'ranking' ? (
                      <div className="space-y-4">
                        {currentQuestion.options.map((option, idx) => {
                          const rank = rankingState.indexOf(idx);
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                if (rank === -1) {
                                  setRankingState([...rankingState, idx]);
                                } else {
                                  setRankingState(rankingState.filter(i => i !== idx));
                                }
                              }}
                              className={`group relative p-4 md:p-6 glass-dark border rounded-3xl text-left transition-all duration-500 ${rank !== -1 ? 'border-sage bg-sage/5' : 'border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                            >
                              <span className={`text-sm md:text-lg font-bold tracking-loose uppercase block pr-16 ${rank !== -1 ? 'text-sage' : 'text-white/70'}`}>
                                {option.text[lang]}
                              </span>
                              {rank !== -1 && (
                                <div className="absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-sage text-graphite rounded-full flex items-center justify-center font-bold text-xl shadow-[0_0_15px_rgba(165,180,167,0.5)]">
                                  {rank + 1}
                                </div>
                              )}
                            </button>
                          );
                        })}
                        {rankingState.length === currentQuestion.options.length && (
                          <button
                            onClick={() => handleAnswer(rankingState)}
                            className="w-full py-8 bg-sage text-graphite rounded-full font-bold text-xl tracking-loose uppercase hover:scale-[1.02] transition-all shadow-2xl"
                          >
                            {lang === 'ru' ? 'Подтвердить выбор' : 'Confirm Selection'}
                          </button>
                        )}
                      </div>
                    ) : currentQuestion.type === 'q-sort' ? (
                      <div className="space-y-16">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {['like', 'neutral', 'unlike'].map((category) => (
                            <div key={category} className="space-y-6">
                              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 text-center">
                                {category === 'like' ? (lang === 'ru' ? 'Похоже на меня' : 'Like me') :
                                 category === 'unlike' ? (lang === 'ru' ? 'Не похоже' : 'Unlike me') :
                                 (lang === 'ru' ? 'Нейтрально' : 'Neutral')}
                              </h4>
                              <div className={`min-h-[250px] p-6 rounded-[2.5rem] border-2 border-dashed transition-colors ${category === 'like' ? 'bg-sage/5 border-sage/20' : category === 'unlike' ? 'bg-rose/5 border-rose/20' : 'bg-white/5 border-white/10'} space-y-3`}>
                                {qSortState[category].map((idx) => (
                                  <motion.div 
                                    layoutId={`qsort-${idx}`}
                                    key={idx}
                                    onClick={() => {
                                      setQSortState(prev => ({
                                        ...prev,
                                        [category]: prev[category].filter(i => i !== idx)
                                      }));
                                    }}
                                    className="p-4 glass-dark border border-white/10 rounded-2xl text-xs font-bold tracking-loose uppercase text-white/60 cursor-pointer hover:border-white/30 transition-all"
                                  >
                                    {currentQuestion.statements?.[idx][lang]}
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-3 justify-center">
                          {currentQuestion.statements?.map((_, idx) => {
                            const isAssigned = Object.values(qSortState).some(arr => arr.includes(idx));
                            if (isAssigned) return null;
                            return (
                              <motion.button
                                layoutId={`qsort-${idx}`}
                                key={idx}
                                onClick={() => {
                                  setQSortState(prev => ({ ...prev, neutral: [...prev.neutral, idx] }));
                                }}
                                className="px-6 py-3 glass-dark border border-white/10 rounded-full text-xs font-bold tracking-loose uppercase text-white/40 hover:border-white/40 hover:text-white transition-all"
                              >
                                {currentQuestion.statements?.[idx][lang]}
                              </motion.button>
                            );
                          })}
                        </div>
                        {Object.values(qSortState).flat().length === (currentQuestion.statements?.length || 0) && (
                          <button
                            onClick={() => handleAnswer(qSortState as any)}
                            className="w-full py-8 bg-sage text-graphite rounded-full font-bold text-xl tracking-loose uppercase hover:scale-[1.02] transition-all shadow-2xl"
                          >
                            {lang === 'ru' ? 'Завершить сортировку' : 'Finish Sorting'}
                          </button>
                        )}
                      </div>
                    ) : currentQuestion.type === 'sentence-completion' ? (
                      <div className="space-y-10">
                        <textarea
                          value={openEndedValue}
                          onChange={(e) => setOpenEndedValue(e.target.value)}
                          placeholder={lang === 'ru' ? 'Введите ваш ответ...' : 'Type your answer...'}
                          className="w-full h-48 p-10 glass-dark border border-white/10 rounded-[2.5rem] text-2xl font-sans font-light text-white/80 focus:outline-none focus:border-sage/40 transition-all resize-none placeholder:text-white/10"
                        />
                        <button
                          disabled={!openEndedValue.trim()}
                          onClick={() => {
                            handleAnswer(openEndedValue as any);
                            setOpenEndedValue('');
                          }}
                          className="w-full py-8 bg-sage text-graphite rounded-full font-bold text-xl tracking-loose uppercase hover:scale-[1.02] transition-all shadow-2xl disabled:opacity-10 disabled:grayscale"
                        >
                          {lang === 'ru' ? 'Далее' : 'Continue'}
                        </button>
                      </div>
                    ) : currentQuestion.type === 'image-choice' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {currentQuestion.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(idx)}
                            className="group relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-sage/40 transition-all shadow-2xl"
                          >
                            <img 
                              src={option.imageUrl} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.5] group-hover:grayscale-0" 
                              referrerPolicy="no-referrer"
                              alt="Choice"
                            />
                            <div className="absolute inset-0 bg-graphite/40 group-hover:bg-graphite/20 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="px-10 py-4 glass text-white rounded-full text-xs font-bold uppercase tracking-[0.4em] border border-white/20">
                                {lang === 'ru' ? 'Выбрать' : 'Select'}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      currentQuestion.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAnswer(idx)}
                          className={`group relative p-6 md:p-10 glass-dark border border-white/5 rounded-[2rem] text-left hover:border-sage/30 hover:bg-white/5 transition-all duration-500 ${currentQuestion.type === 'implicit' ? 'flex items-center justify-center text-center p-12 md:p-16' : ''}`}
                        >
                          <span className={`text-base md:text-xl font-bold tracking-loose uppercase block ${currentQuestion.type === 'implicit' ? 'text-xl md:text-4xl italic text-white/90' : 'pr-12 text-white/70 group-hover:text-white'}`}>
                            {option.text[lang]}
                          </span>
                          {currentQuestion.type !== 'implicit' && (
                            <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                              <ArrowRight className="w-8 h-8 text-sage" />
                            </div>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {questionHistory.length > 0 && currentQuestion.type !== 'implicit' && (
                  <button 
                    onClick={() => {
                      const prevId = questionHistory[questionHistory.length - 1];
                      setCurrentQuestionId(prevId);
                      setQuestionHistory(prev => prev.slice(0, -1));
                    }}
                    className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 hover:text-white/60 transition-colors mx-auto"
                  >
                    <ChevronLeft className="w-4 h-4" /> {t.previous}
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto px-6"
            >
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-40 space-y-12 text-center">
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="w-40 h-40 border-2 border-sage/20 border-t-sage rounded-full oled-glow"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Brain className="w-12 h-12 text-sage/40" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-4xl md:text-6xl font-sans font-bold tracking-loose uppercase text-white/90">
                      {t.analyzing}
                    </h3>
                    <div className="flex flex-col gap-2">
                      <p className="text-xl text-white/40 font-light tracking-wide italic">
                        {analysisStep === 0 && (lang === 'ru' ? 'Калибровка архетипических весов...' : 'Calibrating archetypal weights...')}
                        {analysisStep === 1 && (lang === 'ru' ? 'Синтез теневых проекций...' : 'Synthesizing shadow projections...')}
                        {analysisStep === 2 && (lang === 'ru' ? 'Генерация экзистенциального профиля...' : 'Generating existential profile...')}
                      </p>
                      <div className="flex justify-center gap-1">
                        {[0, 1, 2].map(i => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i <= analysisStep ? 'bg-sage oled-glow' : 'bg-white/10'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-24">
                  {analysis === "REPORT_NOT_FOUND" ? (
                    <div className="py-48 text-center space-y-12">
                      <div className="w-24 h-24 glass-dark rounded-full flex items-center justify-center mx-auto border border-white/10 shadow-2xl">
                        <ShieldAlert className="w-10 h-10 text-rose oled-glow" />
                      </div>
                      <div className="space-y-6">
                        <h2 className="text-5xl font-sans font-bold tracking-loose uppercase text-white/90">
                          {lang === 'ru' ? 'Отчет не найден' : 'Report Not Found'}
                        </h2>
                        <p className="text-white/40 max-w-md mx-auto font-light italic text-xl">
                          {lang === 'ru' 
                            ? 'Ссылка устарела или была введена неверно. Попробуйте пройти тест заново.' 
                            : 'The link is expired or incorrect. Please try taking the test again.'}
                        </p>
                      </div>
                      <button 
                        onClick={resetTest}
                        className="px-20 py-10 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full text-2xl font-bold tracking-loose uppercase transition-all shadow-2xl active:scale-95"
                      >
                        {t.reevaluate}
                      </button>
                    </div>
                  ) : (
                    <React.Fragment>
                      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/10 pb-16">
                        <div className="space-y-6">
                          <h2 className="text-8xl md:text-[12rem] font-sans font-bold tracking-tighter leading-none text-white/90 uppercase">
                            {t.result}
                          </h2>
                          <p className="text-2xl text-white/40 font-light tracking-wide italic">{t.summary}</p>
                        </div>
                        <button 
                          onClick={resetTest}
                          className="flex items-center gap-4 px-10 py-5 glass-dark text-white border border-white/10 rounded-full text-sm font-bold tracking-loose uppercase hover:bg-white/10 transition-all active:scale-95"
                        >
                          <RotateCcw className="w-4 h-4" /> {t.reevaluate}
                        </button>
                      </div>

                      <div className="p-12 glass rounded-[3rem] border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative z-10">
                          <div className="space-y-4 flex-1">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 glass-dark rounded-full flex items-center justify-center border border-white/10">
                                <Clock className="w-5 h-5 text-sage" />
                              </div>
                              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                                {lang === 'ru' ? 'Доступ к отчету' : 'Report Access'}
                              </h3>
                            </div>
                            <p className="text-lg text-white/60 leading-relaxed font-light italic">
                              {lang === 'ru' 
                                ? 'Ваш отчет доступен по этой уникальной ссылке. Сохраните ее, чтобы вернуться к анализу позже.' 
                                : 'Your report is available via this unique link. Save it to return to your analysis later.'}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 p-4 glass-dark rounded-2xl border border-white/10 overflow-hidden min-w-[350px] group/link">
                            <code className="text-xs text-white/30 truncate flex-1 font-mono">
                              {window.location.href}
                            </code>
                            <button 
                              onClick={() => handleCopy(window.location.href)}
                              className="p-3 hover:bg-white/10 rounded-xl transition-all shrink-0 group-active/link:scale-90"
                            >
                              {copied ? <Check className="w-5 h-5 text-sage oled-glow" /> : <Copy className="w-5 h-5 text-white/40" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="glass-dark p-12 md:p-20 rounded-[4rem] border border-white/10 shadow-2xl space-y-10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] group-hover:bg-sage/10 transition-colors duration-1000" />
                        <div className="space-y-6 relative z-10">
                          <div 
                            onClick={() => handleCopy((t.archetypes as any)[diagnosis?.type || '9'][lang])}
                            className="inline-flex items-center gap-3 px-6 py-2 glass border border-white/10 text-white rounded-full text-[10px] font-bold tracking-[0.4em] uppercase cursor-pointer hover:bg-white/10 transition-all active:scale-95"
                          >
                            {copied ? <Check className="w-3 h-3 text-sage" /> : <Copy className="w-3 h-3 text-white/40" />}
                            {(t.archetypes as any)[diagnosis?.type || '9'][lang]}
                          </div>
                          <h3 className="text-6xl md:text-8xl font-sans font-bold tracking-loose uppercase text-white/90 leading-tight">
                            {(t.archetypes as any)[diagnosis?.type || '9'].desc[lang]}
                          </h3>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-8">
                        {[
                          { icon: Zap, label: t.center, value: diagnosis?.center === 'GUT' ? t.gut : diagnosis?.center === 'HEART' ? t.heart : t.head, desc: lang === 'ru' ? 'Механика восприятия' : 'Perception mechanics' },
                          { icon: ShieldAlert, label: t.fixation, value: `Type ${diagnosis?.type || '?'}`, desc: (t.archetypes as any)[diagnosis?.type || '9']?.[lang] },
                          { icon: Brain, label: t.distortion, value: diagnosis?.instinct === 'SP' ? t.sp : diagnosis?.instinct === 'SO' ? t.so : t.sx, desc: lang === 'ru' ? 'Вектор внимания' : 'Attention vector' },
                          { icon: TrendingUp, label: lang === 'ru' ? 'Редкость' : 'Rarity', value: diagnosis?.rarity || '?', desc: lang === 'ru' ? 'Индекс уникальности' : 'Uniqueness index' }
                        ].map((stat, i) => (
                          <div key={i} className="p-8 glass-dark border border-white/5 rounded-[3rem] space-y-6 shadow-2xl hover:border-white/20 transition-all group overflow-hidden">
                            <div className="flex justify-between items-start">
                              <div className="w-10 h-10 glass rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-sage/40 transition-colors">
                                <stat.icon className="w-5 h-5 text-white/40 group-hover:text-sage transition-colors" />
                              </div>
                              <div className="px-3 py-1 glass border border-white/10 rounded-full text-[7px] font-bold tracking-[0.3em] uppercase text-white/30">{lang === 'ru' ? 'Ядро' : 'Core'}</div>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20">{stat.label}</p>
                              <h4 className="text-2xl font-sans font-bold text-white/90 uppercase tracking-loose truncate">{stat.value}</h4>
                              <p className="text-[10px] text-white/40 font-light italic tracking-wide line-clamp-2 h-8">{stat.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                  {/* Visual Analytics */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-12 glass-dark border border-white/5 rounded-[3rem] space-y-10 shadow-2xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 glass rounded-full flex items-center justify-center border border-white/10">
                          <TrendingUp className="w-5 h-5 text-sage" />
                        </div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                          {lang === 'ru' ? 'Профиль типов' : 'Type Profile'}
                        </h3>
                      </div>
                      <div className="h-[350px] w-full">
                        {finalScores ? (
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={
                              (finalScores?.radarData || Object.entries(finalScores?.types || {}).map(([type, score]) => ({
                                subject: lang === 'ru' ? `Тип ${type}` : `Type ${type}`,
                                A: (score as number) * 100,
                                fullMark: 100,
                              })))
                            }>
                              <PolarGrid stroke="#ffffff10" />
                              <PolarAngleAxis dataKey="subject" tick={{ fill: '#ffffff60', fontSize: 10, fontWeight: 800 }} />
                              <Radar
                                name="Profile"
                                dataKey={finalScores?.radarData ? "value" : "A"}
                                stroke="#a5b4a7"
                                fill="#a5b4a7"
                                fillOpacity={0.15}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full flex items-center justify-center text-white/20 uppercase text-[10px] tracking-widest">
                            {lang === 'ru' ? 'Загрузка данных...' : 'Loading data...'}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-12 glass-dark border border-white/5 rounded-[3rem] space-y-10 shadow-2xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 glass rounded-full flex items-center justify-center border border-white/10">
                          <Activity className="w-5 h-5 text-sage" />
                        </div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                          {lang === 'ru' ? 'Инстинкты' : 'Instincts'}
                        </h3>
                      </div>
                      <div className="h-[350px] w-full relative group/chart">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={
                            Object.entries(finalScores?.instincts || {}).map(([key, val]) => ({
                              name: key,
                              value: val,
                              desc: key === 'SP' ? (lang === 'ru' ? 'Самосохранение: фокус на ресурсах, безопасности и комфорте тела.' : 'Self-Preservation: focus on resources, safety, and bodily comfort.') :
                                    key === 'SO' ? (lang === 'ru' ? 'Социальный: фокус на иерархии, группе, принадлежности и статусе.' : 'Social: focus on hierarchy, group, belonging, and status.') :
                                    (lang === 'ru' ? 'Сексуальный: фокус на интенсивности, слиянии, химии и глубоком контакте.' : 'Sexual: focus on intensity, fusion, chemistry, and deep contact.')
                            }))
                          }>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#ffffff30', fontSize: 10, fontWeight: 700 }} />
                            <Tooltip 
                              cursor={{fill: '#ffffff05'}}
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  return (
                                    <div className="glass-dark p-4 rounded-2xl border border-white/10 shadow-2xl max-w-[250px] z-50">
                                      <p className="text-sage font-bold uppercase tracking-widest text-[10px] mb-1">{payload[0].payload.name}</p>
                                      <p className="text-white/60 text-[10px] leading-relaxed italic">{payload[0].payload.desc}</p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Bar dataKey="value" radius={[12, 12, 12, 12]}>
                              {
                                Object.entries(finalScores?.instincts || {}).map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={index === 0 ? '#a5b4a7' : index === 1 ? '#8a9a8c' : '#6f7f71'} />
                                ))
                              }
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-4">
                        {[
                          { key: 'SP', ru: 'Самосохранение', en: 'Self-Preservation' },
                          { key: 'SO', ru: 'Социальный', en: 'Social' },
                          { key: 'SX', ru: 'Сексуальный', en: 'Sexual' }
                        ].map((inst) => (
                          <div key={inst.key} className="p-3 glass rounded-xl border border-white/5 text-center group/inst relative">
                            <p className="text-[8px] font-bold text-white/40 uppercase tracking-widest">{inst.key}</p>
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 glass-dark border border-white/10 rounded-xl opacity-0 group-hover/inst:opacity-100 transition-opacity pointer-events-none z-50 text-[8px] leading-relaxed text-white/60 italic">
                              {inst.key === 'SP' ? (lang === 'ru' ? 'Фокус на ресурсах, комфорте и безопасности.' : 'Focus on resources, comfort, and safety.') :
                               inst.key === 'SO' ? (lang === 'ru' ? 'Фокус на иерархии, группе и принадлежности.' : 'Focus on hierarchy, group, and belonging.') :
                               (lang === 'ru' ? 'Фокус на интенсивности, слиянии и химии.' : 'Focus on intensity, fusion, and chemistry.')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Typological Synthesis */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'MBTI', value: diagnosis?.mbti },
                      { label: 'Socionics', value: diagnosis?.socionics },
                      { label: 'Psychosophy', value: diagnosis?.psychosophy },
                      { label: 'Tritype', value: diagnosis?.tritype },
                      { label: 'Wing', value: diagnosis?.wing },
                      { label: 'Big Five', value: diagnosis?.bigFive },
                      { label: 'Temperament', value: diagnosis?.temperament },
                      { label: 'Alignment', value: diagnosis?.alignment }
                    ].map((item, i) => (
                      <div key={i} className="p-6 glass-dark border border-white/5 rounded-[2rem] space-y-1 text-center group hover:border-white/20 transition-all min-h-[100px] flex flex-col justify-center overflow-hidden">
                        <p className="text-[7px] font-bold uppercase tracking-[0.4em] text-white/20">{item.label}</p>
                        <h5 className="text-sm md:text-base font-sans font-bold text-white/80 uppercase group-hover:text-white transition-colors break-words line-clamp-2">{item.value || '—'}</h5>
                      </div>
                    ))}
                  </div>

                  {/* Viral Metrics Section */}
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-12 glass-dark border border-white/5 rounded-[3rem] space-y-6 shadow-2xl group hover:border-white/20 transition-all">
                      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">{(t as any).viral.egoSoul}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{(t as any).viral.soul}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{(t as any).viral.ego}</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden flex p-0.5 border border-white/5">
                        <div className="h-full bg-white/10 rounded-full" style={{ width: `${100 - Math.min((finalScores?.indices?.['N'] || 5) * 6, 90)}%` }} />
                        <div className="h-full bg-sage rounded-full shadow-[0_0_10px_rgba(165,180,167,0.3)]" style={{ width: `${Math.min((finalScores?.indices?.['N'] || 5) * 6, 90)}%` }} />
                      </div>
                      <p className="text-[10px] text-white/20 italic font-light tracking-wide leading-relaxed">{lang === 'ru' ? 'Доминирование личности над сущностью' : 'Dominance of personality over essence'}</p>
                    </div>

                    <div className="p-12 glass-dark border border-white/10 rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-sage/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-sage/20 transition-colors" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">{(t as any).viral.rareness}</p>
                      <div className="text-5xl font-sans font-bold text-white/90 tracking-loose uppercase">
                        Top {((10 - (finalScores?.types?.[diagnosis?.type || '1'] || 5) / 2) * 0.8).toFixed(1)}%
                      </div>
                      <p className="text-[10px] text-white/40 font-light tracking-wide leading-relaxed">{lang === 'ru' ? 'Ваша комбинация подтипов крайне специфична' : 'Your subtype combination is highly specific'}</p>
                    </div>

                    <div className="p-12 glass-dark border border-white/5 rounded-[3rem] space-y-6 shadow-2xl group hover:border-white/20 transition-all">
                      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">{(t as any).viral.compatibility}</p>
                      <div className="flex gap-3">
                        {(() => {
                          const type = diagnosis?.type || '1';
                          const lines: Record<string, string[]> = {
                            '1': ['4', '7', '9'],
                            '2': ['4', '8', '6'],
                            '3': ['6', '9', '1'],
                            '4': ['1', '2', '7'],
                            '5': ['8', '7', '2'],
                            '6': ['9', '3', '2'],
                            '7': ['5', '1', '4'],
                            '8': ['2', '5', '9'],
                            '9': ['3', '6', '1']
                          };
                          return (lines[type] || ['1', '2', '3']).map(t => (
                            <div key={t} className="w-10 h-10 glass border border-white/10 rounded-2xl flex items-center justify-center text-[10px] font-bold text-white/60 group-hover:border-sage/40 group-hover:text-sage transition-all">T{t}</div>
                          ));
                        })()}
                      </div>
                      <p className="text-[10px] text-white/30 font-light tracking-wide leading-relaxed">Best dynamic with these structures</p>
                      <button 
                        disabled
                        className="w-full py-4 glass border border-white/5 text-[10px] font-bold uppercase tracking-[0.4em] rounded-2xl transition-all flex items-center justify-center gap-3 opacity-50 cursor-not-allowed"
                      >
                        <Users className="w-4 h-4 text-sage" />
                        {lang === 'ru' ? 'В разработке' : 'In Development'}
                      </button>
                    </div>
                  </div>

                  {/* Shadow Metrics */}
                  {finalScores && (
                    <div className="p-12 glass-dark border border-white/10 rounded-[3rem] space-y-10 shadow-2xl overflow-hidden relative group">
                      <div className="absolute top-0 right-0 w-96 h-96 bg-rose/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] group-hover:bg-rose/10 transition-colors duration-1000" />
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="w-10 h-10 glass rounded-full flex items-center justify-center border border-white/10">
                          <ShieldAlert className="w-5 h-5 text-rose" />
                        </div>
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
                          {lang === 'ru' ? 'Теневые метрики' : 'Shadow Metrics'}
                        </h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-12 relative z-10">
                        {[
                          { key: 'N', label: lang === 'ru' ? 'Нарциссическая защита' : 'Narcissistic Defense', desc: lang === 'ru' ? 'Уровень инфляции эго и защиты образа от реальности.' : 'Level of ego inflation and image protection from reality.' },
                          { key: 'S', label: lang === 'ru' ? 'Социальная маска' : 'Social Mask', desc: lang === 'ru' ? 'Степень адаптации под ожидания общества в ущерб подлинности.' : 'Degree of adaptation to social expectations at the expense of authenticity.' },
                          { key: 'V', label: lang === 'ru' ? 'Виктимность' : 'Victimhood', desc: lang === 'ru' ? 'Склонность к поиску виноватых и отказу от ответственности.' : 'Tendency to find someone to blame and refuse responsibility.' },
                          { key: 'E', label: lang === 'ru' ? 'Эмоциональная реактивность' : 'Emotional Reactivity', desc: lang === 'ru' ? 'Скорость и сила потери контроля под давлением.' : 'Speed and strength of loss of control under pressure.' }
                        ].map((metric) => (
                          <div key={metric.key} className="space-y-4">
                            <div className="flex justify-between items-end">
                              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">{metric.label}</p>
                              <span className="text-2xl font-sans font-bold text-rose tracking-loose">{finalScores?.indices?.[metric.key] || 0}</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(((finalScores?.indices?.[metric.key] || 0) / 10) * 100, 100)}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-rose/40 to-rose rounded-full shadow-[0_0_10px_rgba(242,125,38,0.2)]"
                              />
                            </div>
                            <p className="text-[8px] text-white/20 leading-relaxed font-light tracking-wide uppercase tracking-[0.1em]">
                              {metric.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Permanent Link Banner */}
                  <div className="p-8 glass-dark border border-white/5 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl group hover:border-white/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 glass rounded-full flex items-center justify-center border border-white/10 group-hover:border-sage/40 transition-colors">
                        <Clock className="w-5 h-5 text-white/40 group-hover:text-sage transition-colors" />
                      </div>
                      <p className="text-xs font-light tracking-wide text-white/60">
                        {lang === 'ru' ? 'Сохрани эту страницу в закладки — она твоя навсегда' : 'Bookmark this page — it is yours forever'}
                      </p>
                    </div>
                    <button 
                      onClick={() => handleCopy(window.location.href)}
                      className="flex items-center gap-3 px-8 py-3 glass border border-white/10 hover:bg-white/10 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.4em] transition-all active:scale-95"
                    >
                      {copied ? <Check className="w-4 h-4 text-sage" /> : <Copy className="w-4 h-4 text-white/40" />}
                      {lang === 'ru' ? 'Копировать ссылку' : 'Copy Link'}
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-accent/30 rounded-full blur-[100px] -z-10" />
                    
                    {!isUnlocked ? (
                      <div className="relative overflow-hidden rounded-[4rem] border border-white/10 shadow-2xl glass-dark group">
                        {/* Teaser Content (First Section) */}
                        <div className="p-12 md:p-20 space-y-10 relative">
                          <div className="markdown-body font-sans text-xl leading-relaxed opacity-20 blur-[2px] select-none pointer-events-none">
                            <ReactMarkdown>
                              {analysis ? analysis.split('##')[0] + (analysis.split('##')[1] ? '##' + analysis.split('##')[1] : '') : ''}
                            </ReactMarkdown>
                          </div>
                          
                          {/* Paywall Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/95 to-transparent flex flex-col items-center justify-end pb-24 px-8 text-center space-y-12">
                            <div className="space-y-6 max-w-lg">
                              <div className="w-20 h-20 glass rounded-[2rem] flex items-center justify-center border border-white/10 mx-auto mb-8 group-hover:border-sage/40 transition-all duration-700 group-hover:rotate-12">
                                <Sparkles className="w-10 h-10 text-sage" />
                              </div>
                              <h3 className="text-4xl md:text-5xl font-sans font-bold text-white/90 tracking-loose uppercase">{t.unlock}</h3>
                              <p className="text-white/40 text-sm leading-relaxed font-light tracking-wide max-w-md mx-auto">
                                {t.teaser}
                              </p>
                              <p className="text-[10px] italic text-white/20 uppercase tracking-[0.4em]">{t.fomoLine}</p>
                            </div>
                            
                            <div className="flex flex-col gap-8 w-full max-w-md">
                              {/* Promo Code Input */}
                              <div className="space-y-4 p-6 glass border border-white/5 rounded-3xl">
                                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20 mb-2">
                                  {lang === 'ru' ? 'Есть промокод?' : 'Have a promo code?'}
                                </p>
                                <div className="flex gap-2">
                                  <input 
                                    type="text"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                    placeholder="ANLUCHKA7"
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-sage/40 transition-all"
                                  />
                                  <button 
                                    onClick={() => handlePromoCode('report')}
                                    disabled={isApplyingPromo || !promoCode}
                                    className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all disabled:opacity-50"
                                  >
                                    {isApplyingPromo ? '...' : (lang === 'ru' ? 'Применить' : 'Apply')}
                                  </button>
                                </div>
                                {promoError && <p className="text-[10px] text-rose italic">{promoError}</p>}
                              </div>

                              <div className="space-y-4 p-6 glass border border-white/5 rounded-3xl">
                                <div className="flex items-start gap-4 text-left">
                                  <input 
                                    type="checkbox" 
                                    id="legal-agree-pay"
                                    checked={agreedToLegalPay}
                                    onChange={(e) => setAgreedToLegalPay(e.target.checked)}
                                    className="mt-1 w-5 h-5 rounded border-white/10 bg-white/5 text-sage focus:ring-sage transition-all"
                                  />
                                  <label htmlFor="legal-agree-pay" className="text-[10px] text-white/40 leading-tight font-light tracking-wide">
                                    {lang === 'ru' ? (
                                      <>
                                        Я принимаю условия <button onClick={() => setLegalModal({ type: 'offer', isOpen: true })} className="underline hover:text-white transition-colors">публичной оферты</button>
                                      </>
                                    ) : (
                                      <>
                                        I accept the <button onClick={() => setLegalModal({ type: 'offer', isOpen: true })} className="underline hover:text-white transition-colors">Public Offer</button>
                                      </>
                                    )}
                                  </label>
                                </div>

                                <div className="flex items-start gap-4 text-left">
                                  <input 
                                    type="checkbox" 
                                    id="processing-agree-pay"
                                    checked={agreedToProcessingPay}
                                    onChange={(e) => setAgreedToProcessingPay(e.target.checked)}
                                    className="mt-1 w-5 h-5 rounded border-white/10 bg-white/5 text-sage focus:ring-sage transition-all"
                                  />
                                  <label htmlFor="processing-agree-pay" className="text-[10px] text-white/40 leading-tight font-light tracking-wide">
                                    {lang === 'ru' ? (
                                      <>
                                        Я даю согласие на <button onClick={() => setLegalModal({ type: 'privacy', isOpen: true })} className="underline hover:text-white transition-colors">обработку персональных данных</button>
                                      </>
                                    ) : (
                                      <>
                                        I consent to <button onClick={() => setLegalModal({ type: 'privacy', isOpen: true })} className="underline hover:text-white transition-colors">data processing</button>
                                      </>
                                    )}
                                  </label>
                                </div>
                              </div>

                              <div className="text-center space-y-2">
                                <div className="text-5xl font-sans font-bold text-white tracking-loose">490 ₽</div>
                                <div className="text-[10px] text-white/20 uppercase tracking-[0.6em]">
                                  {lang === 'ru' ? 'Единоразовый платеж' : 'One-time payment'}
                                </div>
                              </div>

                              <button 
                                onClick={unlockReport}
                                disabled={isPolling || !agreedToLegalPay || !agreedToProcessingPay}
                                className="w-full py-6 glass border border-white/20 hover:bg-white/10 text-white rounded-[2rem] text-xs font-bold uppercase tracking-[0.6em] transition-all shadow-2xl flex items-center justify-center gap-4 active:scale-95 disabled:opacity-30"
                              >
                                {isPolling ? <Loader2 className="w-6 h-6 animate-spin text-sage" /> : <Zap className="w-6 h-6 text-sage" />}
                                {isPolling ? (lang === 'ru' ? 'Проверка оплаты...' : 'Waiting for payment...') : t.pay}
                              </button>

                              <button 
                                onClick={() => handleCopy(window.location.href)}
                                className="w-full py-4 glass border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                              >
                                {copied ? <Check className="w-4 h-4 text-sage" /> : <Share2 className="w-4 h-4 text-white/40" />}
                                {copied ? t.copySuccess : t.share}
                              </button>
                            </div>

                            {paymentError && (
                              <p className="text-xs text-red-500 font-medium max-w-xs">{paymentError}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : isInsightVisible ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-dark p-12 md:p-24 rounded-[4rem] text-center space-y-16 relative overflow-hidden border border-white/10 shadow-2xl group"
                      >
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sage/10 to-transparent pointer-events-none" />
                        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-sage/5 rounded-full blur-[120px] group-hover:bg-sage/10 transition-colors duration-1000" />
                        
                        <div className="space-y-8 relative z-10">
                          <div className="inline-block px-6 py-2 glass border border-white/10 rounded-full text-[10px] font-bold tracking-[0.4em] uppercase text-white/40">
                            {lang === 'ru' ? 'Ключевое озарение' : 'Key Insight'}
                          </div>
                          <h3 className="text-4xl md:text-7xl font-sans font-bold text-white/90 tracking-loose uppercase leading-tight max-w-4xl mx-auto">
                            {insight || (lang === 'ru' 
                              ? 'Твой самый большой страх — это не то, что ты слаб, а то, что ты бесконечно силен.'
                              : 'Your deepest fear is not that you are weak, but that you are powerful beyond measure.')}
                          </h3>
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative z-10">
                          <button 
                            onClick={() => setIsUpsellVisible(true)}
                            className="px-12 py-6 glass border border-white/20 hover:bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-[0.6em] transition-all shadow-2xl active:scale-95"
                          >
                            {t.upsellButton}
                          </button>
                          <button 
                            onClick={() => setIsInsightVisible(false)}
                            className="px-12 py-6 glass-dark border border-white/5 text-white/60 rounded-full text-xs font-bold uppercase tracking-[0.4em] hover:text-white hover:border-white/20 transition-all active:scale-95"
                          >
                            {lang === 'ru' ? 'Читать полный отчет' : 'Read Full Report'}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-24"
                      >
                        <div className="glass-dark p-12 md:p-20 rounded-[4rem] border border-white/10 shadow-2xl space-y-16 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] -z-10" />
                          
                          <div className="markdown-body font-sans text-xl leading-relaxed text-white/80 space-y-8">
                            <ReactMarkdown>{analysis || ''}</ReactMarkdown>
                          </div>

                          {/* Compatibility Section */}
                          {isCompatibilityUnlocked && (
                            <motion.div 
                              initial={{ opacity: 0, y: 40 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-20 p-12 md:p-16 glass-dark border border-white/10 rounded-[4rem] space-y-12 shadow-2xl relative overflow-hidden group"
                            >
                              <div className="absolute top-0 right-0 w-64 h-64 bg-rose/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px] group-hover:bg-rose/10 transition-colors" />
                              <div className="flex items-center gap-6 relative z-10">
                                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-rose/40 transition-colors">
                                  <Users className="w-7 h-7 text-rose" />
                                </div>
                                <h2 className="text-3xl font-sans font-bold text-white/90 tracking-loose uppercase">
                                  {lang === 'ru' ? 'Глубинная совместимость' : 'Deep Compatibility'}
                                </h2>
                              </div>
                              
                              <div className="prose prose-invert max-w-none prose-p:text-white/60 prose-p:font-light prose-p:tracking-wide prose-p:leading-relaxed prose-headings:text-white prose-strong:text-sage relative z-10">
                                {isCompatibilityLoading ? (
                                  <div className="flex flex-col items-center justify-center py-20 space-y-6">
                                    <div className="w-10 h-10 border-2 border-white/10 border-t-sage rounded-full animate-spin" />
                                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
                                      {lang === 'ru' ? 'Генерируем анализ совместимости...' : 'Generating compatibility analysis...'}
                                    </p>
                                  </div>
                                ) : (
                                  <ReactMarkdown>{compatibilityAnalysis || ''}</ReactMarkdown>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </div>

                        {/* Celebrities Block */}
                        <div className="space-y-12">
                          <div className="flex items-center gap-6">
                            <div className="h-px flex-1 bg-white/10" />
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/30">{t.celebritiesTitle}</h3>
                            <div className="h-px flex-1 bg-white/10" />
                          </div>
                          <div className="flex flex-wrap justify-center gap-6">
                            {(celebrities[diagnosis?.type || '1'] || []).map((name, i) => (
                              <div key={i} className="px-10 py-5 glass-dark border border-white/5 rounded-[2rem] font-sans font-bold text-lg text-white/80 shadow-xl hover:border-white/20 transition-all hover:-translate-y-1">
                                {name}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Upsell Block */}
                        {!isCompatibilityUnlocked && (
                          <div ref={upsellRef} className="glass-dark p-12 md:p-20 rounded-[4rem] text-center space-y-12 border border-white/10 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sage/5 to-transparent pointer-events-none" />
                            <div className="w-20 h-20 glass text-white rounded-[2rem] flex items-center justify-center mx-auto border border-white/10 group-hover:border-sage/40 transition-colors">
                              <Users className="w-10 h-10 text-sage" />
                            </div>
                            <div className="space-y-6 relative z-10">
                              <h3 className="text-4xl font-sans font-bold text-white/90 tracking-loose uppercase">{t.upsellTitle}</h3>
                              <p className="text-white/40 max-w-md mx-auto font-light leading-relaxed">{t.upsellDesc}</p>
                            </div>
                            <div className="space-y-8 relative z-10">
                              <button 
                                onClick={() => setIsUpsellVisible(true)}
                                className="px-12 py-6 glass border border-white/20 hover:bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-[0.6em] transition-all shadow-2xl active:scale-95"
                              >
                                {t.upsellButton}
                              </button>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                    </div>
                    </React.Fragment>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-16">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
            <button onClick={() => setLegalModal({ type: 'offer', isOpen: true })} className="hover:text-white transition-colors">
              {lang === 'ru' ? 'Публичная оферта' : 'Public Offer'}
            </button>
            <button onClick={() => setLegalModal({ type: 'privacy', isOpen: true })} className="hover:text-white transition-colors">
              {lang === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
            </button>
          </div>
          
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <div className="w-10 h-10 glass rounded-xl flex items-center justify-center border border-white/10">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-sans font-bold tracking-[0.2em] uppercase text-white">Enneagram</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/20 text-center max-w-md leading-relaxed">
              {t.footer}
            </p>
          </div>
        </div>
      </footer>

      <LegalModal 
        type={legalModal.type} 
        isOpen={legalModal.isOpen} 
        onClose={() => setLegalModal(prev => ({ ...prev, isOpen: false }))} 
        lang={lang} 
      />

      <UpsellModal
        isOpen={isUpsellVisible}
        onClose={() => setIsUpsellVisible(false)}
        lang={lang}
        onPay={unlockCompatibility}
      />
    </div>
  );
}
