import { Question } from '../types';

export const questions: Question[] = [
  // --- PHASE 1: PASSIONS & FIXATIONS (IPSATIVE) ---
  {
    id: 'p1_1',
    phase: 1,
    type: 'ipsative',
    tags: ['8', '1', '9', '5'],
    text: {
      en: "If you could eradicate only one quality in humanity, which would it be?",
      ru: "Если бы вы могли искоренить в человечестве только одно качество, что бы это было?"
    },
    options: [
      {
        text: { en: "Weakness and the inability to protect oneself from pressure.", ru: "Слабость и неспособность защитить себя от давления." },
        weight: { '8': 2, 'Lust': 1 },
        likelihoods: { '8_SP': 0.8, '8_SO': 0.7, '8_SX': 0.9, '1_SP': 0.1 },
        logic: "Type 8: Lust/Power vs vulnerability."
      },
      {
        text: { en: "Injustice and moral sloppiness.", ru: "Несправедливость и моральную нечистоплотность." },
        weight: { '1': 2, 'Anger': 1 },
        likelihoods: { '1_SP': 0.9, '1_SO': 0.8, '1_SX': 0.7, '8_SP': 0.1 },
        logic: "Type 1: Anger/Perfectionism."
      },
      {
        text: { en: "Indifference and unwillingness to participate in a common cause.", ru: "Безразличие и нежелание участвовать в общем деле." },
        weight: { '9': 2, 'Sloth': 1 },
        likelihoods: { '9_SP': 0.7, '9_SO': 0.9, '9_SX': 0.6, '5_SP': 0.2 },
        logic: "Type 9: Sloth/Over-adaptation."
      },
      {
        text: { en: "Stupidity and lack of critical thinking.", ru: "Глупость и отсутствие критического мышления." },
        weight: { '5': 2, 'Avarice': 1 },
        likelihoods: { '5_SP': 0.9, '5_SO': 0.8, '5_SX': 0.7, '6_SP': 0.3 },
        logic: "Type 5: Avarice/Knowledge."
      }
    ]
  },
  {
    id: 'p1_2',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "In moments of deep loneliness, what is the nature of your emptiness?",
      ru: "В моменты глубокого одиночества, какова природа вашей пустоты?"
    },
    options: [
      {
        text: { en: "A sharp lack of something vital that others have, but I am deprived of forever.", ru: "Острая нехватка чего-то жизненно важного, что есть у других, но чего я лишен навсегда." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Type 4: Envy (Feeling of lack)."
      },
      {
        text: { en: "A need to close all doors so no one can take my last resources.", ru: "Потребность закрыть все двери, чтобы никто не мог забрать мои последние ресурсы." },
        weight: { '5': 2, 'Avarice': 1 },
        logic: "Type 5: Avarice (Retention)."
      },
      {
        text: { en: "A fear that if I am not 'useful', this emptiness will swallow me whole.", ru: "Страх, что если я не буду «полезным», эта пустота поглотит меня целиком." },
        weight: { '2': 2, 'Pride': 1 },
        logic: "Type 2: Pride (False abundance)."
      },
      {
        text: { en: "A frantic search for new plans to avoid being left alone with this void.", ru: "Суета и поиск новых планов, чтобы не дай бог не остаться с этой пустотой наедине." },
        weight: { '7': 2, 'Gluttony': 1 },
        logic: "Type 7: Gluttony (Idealization)."
      }
    ]
  },
  {
    id: 'p1_3',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "You enter a room full of strangers. What is your first automatic 'filter'?",
      ru: "Вы входите в комнату, полную незнакомых людей. Каков ваш первый автоматический 'фильтр'?"
    },
    options: [
      {
        text: { en: "How can I calibrate my presence to match the unspoken standard of value here?", ru: "Как мне откалибровать свое присутствие, чтобы соответствовать негласному стандарту ценности здесь?" },
        weight: { '3': 2, 'Vanity': 1 },
        logic: "Type 3: Vanity (Image calibration)."
      },
      {
        text: { en: "Who here represents a potential instability and where is the exit?", ru: "Кто здесь представляет потенциальную нестабильность и где находится точка опоры?" },
        weight: { '6': 2, 'Fear': 1 },
        logic: "Type 6: Fear (Safety scanning)."
      },
      {
        text: { en: "How can I radiate a warmth that makes my presence indispensable?", ru: "Как мне излучать тепло, которое сделает мое присутствие необходимым для других?" },
        weight: { '2': 2, 'Pride': 1 },
        logic: "Type 2: Pride (Relational seduction)."
      },
      {
        text: { en: "How can I minimize my footprint to preserve my internal equilibrium?", ru: "Как мне минимизировать свой след, чтобы сохранить внутреннее равновесие?" },
        weight: { '5': 2, 'Avarice': 1 },
        logic: "Type 5: Avarice (Energy conservation)."
      }
    ]
  },
  {
    id: 'p1_4',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "When you feel a strong inner impulse that seems 'wrong' to you...",
      ru: "Когда вы чувствуете сильный внутренний импульс, который кажется вам 'неправильным'..."
    },
    options: [
      {
        text: { en: "I immediately suppress it and do what is 'objectively necessary'.", ru: "Я немедленно подавляю его и делаю то, что «объективно необходимо»." },
        weight: { '1': 2, 'ReactionFormation': 1 },
        logic: "Type 1: Reaction Formation."
      },
      {
        text: { en: "I immerse myself in this feeling, nurturing it as proof of my uniqueness.", ru: "Я погружаюсь в это чувство, лелея его как доказательство моей уникальности." },
        weight: { '4': 2, 'Introjection': 1 },
        logic: "Type 4: Introjection."
      },
      {
        text: { en: "I act impulsively to discharge the tension without thinking of consequences.", ru: "Я действую импульсивно, чтобы разрядить напряжение, не задумываясь о последствиях." },
        weight: { '8': 2, 'Lust': 1 },
        logic: "Type 8: Lust."
      },
      {
        text: { en: "I rationalize it, turning it into an interesting concept or plan.", ru: "Я рационализирую его, превращая в интересную концепцию или план." },
        weight: { '7': 2, 'Idealization': 1 },
        logic: "Type 7: Idealization."
      }
    ]
  },
  {
    id: 'p1_5',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "What is your internal response to a lack of external stimulation?",
      ru: "Какова ваша внутренняя реакция на отсутствие внешней стимуляции?"
    },
    options: [
      {
        text: { en: "A restless drive to find a new horizon or a mental escape.", ru: "Беспокойное стремление найти новый горизонт или ментальный побег." },
        weight: { '7': 2, 'Gluttony': 1 },
        logic: "Type 7: Gluttony (Mental gluttony)."
      },
      {
        text: { en: "An automatic scan for what is 'wrong' or needs correction in my environment.", ru: "Автоматический поиск того, что «не так» или требует исправления в моем окружении." },
        weight: { '1': 2, 'Anger': 1 },
        logic: "Type 1: Perfectionism (Internal critic)."
      },
      {
        text: { en: "A comfortable descent into a familiar, low-energy state of 'being'.", ru: "Комфортное погружение в привычное низкоэнергетическое состояние «бытия»." },
        weight: { '9': 2, 'Sloth': 1 },
        logic: "Type 9: Sloth (Psychological inertia)."
      },
      {
        text: { en: "A deepening of the internal void where my true, unvarnished self resides.", ru: "Углубление внутренней пустоты, где обитает мое истинное, неприкрашенное «Я»." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Type 4: Envy (Melancholic depth)."
      }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_1',
    phase: 1,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Instinctively choose the word that causes more inner resistance:",
      ru: "Мгновенно выберите слово, которое вызывает у вас большее внутреннее сопротивление:"
    },
    options: [
      { text: { en: "Void", ru: "Пустота" }, weight: { '4': 1, '5': 1 } },
      { text: { en: "Chaos", ru: "Хаос" }, weight: { '1': 1, '6': 1 } },
      { text: { en: "Weakness", ru: "Бессилие" }, weight: { '8': 1, '3': 1 } },
      { text: { en: "Ordinariness", ru: "Обыденность" }, weight: { '7': 1, '4': 1 } }
    ]
  },

  // --- PHASE 2: SUBTYPES & DEFENSE MECHANISMS ---
  {
    id: 'p2_1',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "In a group, you often feel that...",
      ru: "В группе вы чаще всего чувствуете, что..."
    },
    options: [
      {
        text: { en: "I must merge with the common rhythm to not be 'too much'.", ru: "Я должен слиться с общим ритмом, чтобы не быть «слишком»." },
        weight: { '9': 1, 'SO': 2 },
        logic: "Social 9: Participation."
      },
      {
        text: { en: "I am the only one who truly understands the depth of the tragedy occurring.", ru: "Я единственный, кто по-настоящему понимает глубину происходящей трагедии." },
        weight: { '4': 1, 'SO': 2 },
        logic: "Social 4: Shame."
      },
      {
        text: { en: "I feel a drive to be the most effective and competent version of myself.", ru: "Я чувствую стремление быть самой эффективной и компетентной версией себя." },
        weight: { '3': 1, 'SP': 2 },
        logic: "Self-Preservation 3: Security through competence."
      },
      {
        text: { en: "I must challenge the leader to check if they are worthy of their place.", ru: "Я должен бросить вызов лидеру, чтобы проверить, достоин ли он своего места." },
        weight: { '6': 1, 'SX': 2 },
        logic: "Sexual 6: Strength/Beauty."
      }
    ]
  },
  {
    id: 'p2_2',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Innocence' is...",
      ru: "Ваше отношение к 'Невинности' — это..."
    },
    options: [
      {
        text: { en: "Something lost long ago, replaced by the necessity of being tough.", ru: "Что-то давно утраченное, замененное необходимостью быть жестким." },
        weight: { '8': 2, 'Lust': 1 },
        logic: "Type 8: Rejection of innocence."
      },
      {
        text: { en: "A mask I wear to hide my true, more 'dark' desires.", ru: "Маска, которую я ношу, чтобы скрыть свои истинные, более «темные» желания." },
        weight: { '7': 1, 'Fraudulence': 1 },
        logic: "Type 7: Fraudulence."
      },
      {
        text: { en: "A burden that makes me vulnerable to the world's cruelty.", ru: "Обуза, которая делает меня беззащитным перед жестокостью мира." },
        weight: { '6': 1, 'Fear': 1 },
        logic: "Type 6: Fear."
      },
      {
        text: { en: "An ideal I strive for, but constantly fail to reach.", ru: "Идеал, к которому я стремлюсь, но постоянно не дотягиваю." },
        weight: { '1': 1, 'Anger': 1 },
        logic: "Type 1: Perfectionism."
      }
    ]
  },
  {
    id: 'p2_3',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "If your anxiety were a physical object, how would you handle it?",
      ru: "Если бы ваша тревога была физическим объектом, как бы вы с ней обращались?"
    },
    options: [
      {
        text: { en: "I would lock it in a cold, dark room and throw away the key.", ru: "Я бы запер ее в холодной темной комнате и выбросил ключ." },
        weight: { '5': 2, 'Isolation': 1 },
        logic: "Type 5: Isolation."
      },
      {
        text: { en: "I would wear it as a heavy, beautiful ornament for everyone to see.", ru: "Я бы носил ее как тяжелое, красивое украшение на виду у всех." },
        weight: { '4': 2, 'Introjection': 1 },
        logic: "Type 4: Introjection."
      },
      {
        text: { en: "I would try to 'sell' it to others, convincing them it's a valuable experience.", ru: "Я бы попытался «продать» ее другим, убедив их, что это ценный опыт." },
        weight: { '3': 2, 'Identification': 1 },
        logic: "Type 3: Identification."
      },
      {
        text: { en: "I would attack it before it has a chance to grow.", ru: "Я бы напал на нее первым, прежде чем она успеет вырасти." },
        weight: { '6': 1, 'SX': 2 },
        logic: "Sexual 6: Counter-phobic."
      }
    ]
  },
  {
    id: 'p2_4',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "What is your most 'shameful' secret about your relationship with people?",
      ru: "Каков ваш самый «постыдный» секрет в отношениях с людьми?"
    },
    options: [
      {
        text: { en: "I feel like I'm 'acting' even when I'm being sincere.", ru: "Мне кажется, что я «играю роль», даже когда я искренен." },
        weight: { '3': 2, 'Vanity': 1 },
        logic: "Type 3: Deceit."
      },
      {
        text: { en: "I secretly want them to suffer as much as I do.", ru: "Я втайне хочу, чтобы они страдали так же сильно, как и я." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Type 4: Competitive suffering."
      },
      {
        text: { en: "I only value them as long as they provide me with information or resources.", ru: "Я ценю их только до тех пор, пока они дают мне информацию или ресурсы." },
        weight: { '5': 2, 'Avarice': 1 },
        logic: "Type 5: Detachment."
      },
      {
        text: { en: "I feel superior to them because I can see their flaws so clearly.", ru: "Я чувствую свое превосходство, потому что так ясно вижу их недостатки." },
        weight: { '1': 2, 'Anger': 1 },
        logic: "Type 1: Superiority."
      }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_2',
    phase: 2,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "What is your soul's current 'temperature'?",
      ru: "Какова сейчас «температура» вашей души?"
    },
    options: [
      { text: { en: "Ice Cold", ru: "Ледяная" }, weight: { '5': 1, '1': 1 } },
      { text: { en: "Burning Hot", ru: "Раскаленная" }, weight: { '8': 1, '2': 1, '4': 1 } },
      { text: { en: "Lukewarm", ru: "Теплая (пресная)" }, weight: { '9': 1, '7': 1 } },
      { text: { en: "Feverish", ru: "Лихорадочная" }, weight: { '3': 1, '6': 1 } }
    ]
  },

  // --- PHASE 3: DIFFERENTIAL DIAGNOSIS ---
  {
    id: 'p3_1',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are praised for your help, your internal reaction is...",
      ru: "Когда вас хвалят за помощь, ваша внутренняя реакция — это..."
    },
    options: [
      {
        text: { en: "A sense of pride: 'They couldn't have done it without me'.", ru: "Чувство гордости: «Они бы не справились без меня»." },
        weight: { '2': 2, 'SO': 2 },
        logic: "Social 2: Indispensability."
      },
      {
        text: { en: "A sense of relief: 'I am finally accepted and won't be rejected'.", ru: "Чувство облегчения: «Меня наконец-то приняли и не отвергнут»." },
        weight: { '9': 2, 'SO': 2 },
        logic: "Social 9: Acceptance."
      },
      {
        text: { en: "A sense of suspicion: 'What do they want from me now?'.", ru: "Чувство подозрения: «Что им от меня нужно теперь?»." },
        weight: { '6': 2, 'Fear': 1 },
        logic: "Type 6: Suspicion."
      },
      {
        text: { en: "A sense of irritation: 'They are distracting me from my real work'.", ru: "Чувство раздражения: «Они отвлекают меня от настоящих дел»." },
        weight: { '1': 1, '5': 1 },
        logic: "Type 1 or 5: Autonomy."
      }
    ]
  },
  {
    id: 'p3_2',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Authority' is best described as...",
      ru: "Ваши отношения с «Авторитетом» лучше всего описать как..."
    },
    options: [
      {
        text: { en: "I am my own authority; others are either with me or against me.", ru: "Я сам себе авторитет; остальные либо со мной, либо против меня." },
        weight: { '8': 2, 'Lust': 1 },
        logic: "Type 8: Power."
      },
      {
        text: { en: "I seek a reliable authority to obey, but secretly doubt it.", ru: "Я ищу надежный авторитет, чтобы подчиниться, но втайне сомневаюсь в нем." },
        weight: { '6': 2, 'Fear': 1 },
        logic: "Type 6: Ambivalence."
      },
      {
        text: { en: "I ignore authority, creating my own world of rules and logic.", ru: "Я игнорирую авторитеты, создавая свой мир правил и логики." },
        weight: { '5': 2, 'Avarice': 1 },
        logic: "Type 5: Detachment."
      },
      {
        text: { en: "I try to become the authority by being the most perfect and correct.", ru: "Я пытаюсь стать авторитетом, будучи самым совершенным и правильным." },
        weight: { '1': 2, 'Anger': 1 },
        logic: "Type 1: Perfectionism."
      }
    ]
  },
  {
    id: 'p3_3',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you see someone suffering, your first impulse is...",
      ru: "Когда вы видите чье-то страдание, ваш первый импульс — это..."
    },
    options: [
      {
        text: { en: "To feel a strange kinship, as if their pain justifies mine.", ru: "Почувствовать странное родство, будто их боль оправдывает мою." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Type 4: Introjection."
      },
      {
        text: { en: "To immediately offer help to feel powerful and needed.", ru: "Немедленно предложить помощь, чтобы почувствовать себя сильным и нужным." },
        weight: { '2': 2, 'Pride': 1 },
        logic: "Type 2: Seduction."
      },
      {
        text: { en: "To feel overwhelmed and want to distance myself to preserve my peace.", ru: "Почувствовать перегрузку и захотеть отстраниться, чтобы сохранить свой покой." },
        weight: { '9': 1, '5': 1 },
        logic: "Type 9/5: Preservation."
      },
      {
        text: { en: "To analyze the cause of suffering and suggest a logical solution.", ru: "Проанализировать причину страдания и предложить логичное решение." },
        weight: { '7': 1, '6': 1 },
        logic: "Head types: Rationalization."
      }
    ]
  },
  {
    id: 'p3_4',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you encounter a system with established protocols...",
      ru: "Когда вы сталкиваетесь с системой, в которой есть установленные протоколы..."
    },
    options: [
      {
        text: { en: "I look for the logic behind them and ignore those that seem arbitrary.", ru: "Я ищу логику за ними и игнорирую те, что кажутся произвольными." },
        weight: { '8': 2, 'Lust': 1 },
        logic: "Type 8: Autonomy."
      },
      {
        text: { en: "I feel a sense of security knowing there is a clear framework to follow.", ru: "Я чувствую безопасность, зная, что есть четкая структура, которой нужно следовать." },
        weight: { '1': 2, 'Anger': 1 },
        logic: "Type 1: Order."
      },
      {
        text: { en: "I look for loopholes or ways to make the system more flexible for my needs.", ru: "Я ищу лазейки или способы сделать систему более гибкой под мои нужды." },
        weight: { '7': 2, 'Gluttony': 1 },
        logic: "Type 7: Freedom."
      },
      {
        text: { en: "I worry about the consequences of accidentally deviating from the norm.", ru: "Я беспокоюсь о последствиях случайного отклонения от нормы." },
        weight: { '6': 2, 'Fear': 1 },
        logic: "Type 6: Compliance."
      }
    ]
  },

  // --- VALIDITY SCALES (TRAPS) ---
  {
    id: 'val_1',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Which of these statements feels more like your 'uncomfortable truth'?",
      ru: "Какое из этих утверждений больше похоже на вашу «неудобную правду»?"
    },
    options: [
      {
        text: { en: "I often exaggerate my problems to get attention.", ru: "Я часто преувеличиваю свои проблемы, чтобы привлечь внимание." },
        weight: { '4': 2, 'Aggravation': 1 },
        logic: "Validity: Aggravation."
      },
      {
        text: { en: "I almost never have inner conflicts; I always know what I want.", ru: "У меня практически не бывает внутренних конфликтов; я всегда знаю, чего хочу." },
        weight: { '3': 2, '7': 2, 'Dissimulation': 1 },
        logic: "Validity: Dissimulation."
      },
      {
        text: { en: "I feel like I don't have a 'self' at all, just a reflection of others.", ru: "Мне кажется, что у меня вообще нет «себя», только отражение других." },
        weight: { '9': 2, 'Sloth': 1 },
        logic: "Type 9: Over-adaptation."
      },
      {
        text: { en: "I secretly enjoy it when things go wrong for others.", ru: "Я втайне радуюсь, когда у других что-то идет не так." },
        weight: { '8': 2, '4': 1 },
        logic: "Shadow: Lust/Envy."
      }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_3',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Pick the shape of your 'Ego':",
      ru: "Выберите форму вашего «Эго»:"
    },
    options: [
      { text: { en: "Sharp Triangle", ru: "Острый треугольник" }, weight: { '1': 1, '8': 1, '3': 1 } },
      { text: { en: "Infinite Circle", ru: "Бесконечный круг" }, weight: { '9': 1, '7': 1, '2': 1 } },
      { text: { en: "Closed Square", ru: "Закрытый квадрат" }, weight: { '5': 1, '6': 1 } },
      { text: { en: "Broken Line", ru: "Ломаная линия" }, weight: { '4': 1 } }
    ]
  },

  // --- PHASE 3: DEEP PSYCHODYNAMICS ---
  {
    id: 'p3_5',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "In a conflict, your 'weapon' of choice is...",
      ru: "В конфликте ваше «оружие» — это..."
    },
    options: [
      {
        text: { en: "Cold silence and withdrawal.", ru: "Холодное молчание и уход в себя." },
        weight: { '5': 2, '1': 1 },
        logic: "Isolation/Control."
      },
      {
        text: { en: "Explosive anger and direct attack.", ru: "Взрывной гнев и прямая атака." },
        weight: { '8': 2, 'Lust': 1 },
        logic: "Lust."
      },
      {
        text: { en: "Guilt-tripping and emotional manipulation.", ru: "Вызывание чувства вины и эмоциональная манипуляция." },
        weight: { '2': 2, '4': 1 },
        logic: "Pride/Envy."
      },
      {
        text: { en: "Humor and de-escalation.", ru: "Юмор и разрядка обстановки." },
        weight: { '7': 2, '9': 1 },
        logic: "Avoidance."
      }
    ]
  },
  {
    id: 'p3_6',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Pain' is...",
      ru: "Ваше отношение к «Боли» — это..."
    },
    options: [
      {
        text: { en: "I have a high threshold; I just don't notice it.", ru: "У меня высокий порог; я ее просто не замечаю." },
        weight: { '8': 2, '9': 1 },
        logic: "Desensitization."
      },
      {
        text: { en: "It's my constant companion, making me feel alive.", ru: "Это мой постоянный спутник, заставляющий меня чувствовать себя живым." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Introjection."
      },
      {
        text: { en: "It's something to be fixed or avoided at all costs.", ru: "Это то, что нужно исправить или избежать любой ценой." },
        weight: { '1': 1, '7': 1 },
        logic: "Perfectionism/Idealization."
      },
      {
        text: { en: "It's a signal that I need to be more careful and prepared.", ru: "Это сигнал, что мне нужно быть осторожнее и лучше готовиться." },
        weight: { '6': 2, 'Fear': 1 },
        logic: "Fear."
      }
    ]
  },
  {
    id: 'p3_7',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you look in the mirror, you see...",
      ru: "Когда вы смотритесь в зеркало, вы видите..."
    },
    options: [
      {
        text: { en: "A project that needs constant improvement.", ru: "Проект, который требует постоянного улучшения." },
        weight: { '3': 1, '1': 1 },
        logic: "Image/Perfection."
      },
      {
        text: { en: "A stranger I don't really recognize.", ru: "Незнакомца, которого я на самом деле не узнаю." },
        weight: { '9': 2, '5': 1 },
        logic: "Alienation."
      },
      {
        text: { en: "Someone who is fundamentally 'wrong' or 'broken'.", ru: "Кого-то, кто фундаментально «неправилен» или «сломан»." },
        weight: { '4': 2, 'Envy': 1 },
        logic: "Envy/Lack."
      },
      {
        text: { en: "A powerful force that the world should reckon with.", ru: "Мощную силу, с которой миру стоит считаться." },
        weight: { '8': 2, '2': 1 },
        logic: "Lust/Pride."
      }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_4',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Choose your 'Weapon':",
      ru: "Выберите ваше «Оружие»:"
    },
    options: [
      { text: { en: "Shield", ru: "Щит" }, weight: { '6': 1, '5': 1, '9': 1 } },
      { text: { en: "Sword", ru: "Меч" }, weight: { '8': 1, '1': 1 } },
      { text: { en: "Mirror", ru: "Зеркало" }, weight: { '3': 1, '4': 1 } },
      { text: { en: "Magnet", ru: "Магнит" }, weight: { '2': 1, '7': 1 } }
    ]
  },
  {
    id: 'imp_5',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Choose your 'Home':",
      ru: "Выберите ваш «Дом»:"
    },
    options: [
      { text: { en: "Fortress", ru: "Крепость" }, weight: { '5': 1, '6': 1, '8': 1 } },
      { text: { en: "Stage", ru: "Сцена" }, weight: { '3': 1, '2': 1, '7': 1 } },
      { text: { en: "Temple", ru: "Храм" }, weight: { '1': 1, '4': 1 } },
      { text: { en: "Garden", ru: "Сад" }, weight: { '9': 1 } }
    ]
  },

  // --- NEW QUESTIONS (PHASE 1 CONTINUED) ---
  {
    id: 'p1_6',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "If you were a color, which shade would you be?",
      ru: "Если бы вы были цветом, какой оттенок вы бы выбрали?"
    },
    options: [
      { text: { en: "Deep, mourning violet.", ru: "Глубокий, траурный фиолетовый." }, weight: { '4': 2, 'Envy': 1 }, logic: "Type 4: Melancholy." },
      { text: { en: "Blinding, sterile white.", ru: "Ослепительный, стерильный белый." }, weight: { '1': 2, 'Anger': 1 }, logic: "Type 1: Purity/Perfection." },
      { text: { en: "Neon, electric orange.", ru: "Неоновый, электрический оранжевый." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Type 7: Stimulation." },
      { text: { en: "Matte, heavy black.", ru: "Матовый, тяжелый черный." }, weight: { '8': 2, 'Lust': 1 }, logic: "Type 8: Power/Solidity." }
    ]
  },
  {
    id: 'p1_7',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Silence'?",
      ru: "Каковы ваши отношения с «Тишиной»?"
    },
    options: [
      { text: { en: "A sanctuary where I can finally be alone with my thoughts.", ru: "Убежище, где я могу наконец остаться наедине со своими мыслями." }, weight: { '5': 2, 'Avarice': 1 }, logic: "Type 5: Isolation." },
      { text: { en: "A threat that forces me to hear my inner anxiety.", ru: "Угроза, которая заставляет меня слышать мою внутреннюю тревогу." }, weight: { '6': 2, 'Fear': 1 }, logic: "Type 6: Fear." },
      { text: { en: "A void that I must fill with activity or noise.", ru: "Пустота, которую я должен заполнить деятельностью или шумом." }, weight: { '9': 1, '7': 1 }, logic: "Type 9/7: Avoidance." },
      { text: { en: "A stage where my inner drama unfolds.", ru: "Сцена, на которой разворачивается моя внутренняя драма." }, weight: { '4': 2, 'Envy': 1 }, logic: "Type 4: Introjection." }
    ]
  },
  {
    id: 'p1_8',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "When you fail, your first thought is...",
      ru: "Когда вы терпите неудачу, ваша первая мысль — это..."
    },
    options: [
      { text: { en: "I didn't try hard enough; I must be more perfect.", ru: "Я недостаточно старался; я должен быть более совершенным." }, weight: { '1': 2, 'Anger': 1 }, logic: "Type 1: Perfectionism." },
      { text: { en: "How can I spin this so it looks like a success?", ru: "Как мне преподнести это так, чтобы это выглядело как успех?" }, weight: { '3': 2, 'Vanity': 1 }, logic: "Type 3: Deceit." },
      { text: { en: "I knew it; the world is against me.", ru: "Я так и знал; мир против меня." }, weight: { '6': 2, 'Fear': 1 }, logic: "Type 6: Suspicion." },
      { text: { en: "It doesn't matter; there are other opportunities.", ru: "Это не имеет значения; есть другие возможности." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Type 7: Rationalization." }
    ]
  },
  {
    id: 'p1_9',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Desire'?",
      ru: "Каковы ваши отношения с «Желанием»?"
    },
    options: [
      { text: { en: "I want everything, and I want it now.", ru: "Я хочу всего, и я хочу этого сейчас." }, weight: { '8': 2, 'Lust': 1 }, logic: "Type 8: Lust." },
      { text: { en: "I'm afraid of my desires; they feel too dangerous.", ru: "Я боюсь своих желаний; они кажутся слишком опасными." }, weight: { '6': 2, 'Fear': 1 }, logic: "Type 6: Fear." },
      { text: { en: "I don't know what I want; I just follow others.", ru: "Я не знаю, чего хочу; я просто следую за другими." }, weight: { '9': 2, 'Sloth': 1 }, logic: "Type 9: Sloth." },
      { text: { en: "I want what I can't have.", ru: "Я хочу того, чего не могу получить." }, weight: { '4': 2, 'Envy': 1 }, logic: "Type 4: Envy." }
    ]
  },
  {
    id: 'p1_10',
    phase: 1,
    type: 'ipsative',
    text: {
      en: "If you were an animal, which one would you be?",
      ru: "Если бы вы были животным, кем бы вы были?"
    },
    options: [
      { text: { en: "A solitary owl, watching from the shadows.", ru: "Одинокая сова, наблюдающая из тени." }, weight: { '5': 2, 'Avarice': 1 }, logic: "Type 5: Detachment." },
      { text: { en: "A peacock, showing off my beauty.", ru: "Павлин, демонстрирующий свою красоту." }, weight: { '3': 2, 'Vanity': 1 }, logic: "Type 3: Image." },
      { text: { en: "A tiger, protecting my territory.", ru: "Тигр, защищающий свою территорию." }, weight: { '8': 2, 'Lust': 1 }, logic: "Type 8: Power." },
      { text: { en: "A chameleon, blending in with the environment.", ru: "Хамелеон, сливающийся с окружающей средой." }, weight: { '9': 2, 'Sloth': 1 }, logic: "Type 9: Over-adaptation." }
    ]
  },

  // --- PHASE 2 CONTINUED: DEFENSE MECHANISMS & SUBTYPES ---
  {
    id: 'p2_5',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "When you feel guilty, your first reaction is...",
      ru: "Когда вы чувствуете вину, ваша первая реакция — это..."
    },
    options: [
      { text: { en: "To find a logical reason why I'm not to blame.", ru: "Найти логическую причину, почему я не виноват." }, weight: { '7': 2, 'Rationalization': 1 }, logic: "Type 7: Rationalization." },
      { text: { en: "To punish myself even more than others would.", ru: "Наказать себя еще сильнее, чем это сделали бы другие." }, weight: { '1': 2, '4': 1 }, logic: "Type 1/4: Self-criticism." },
      { text: { en: "To do something good for the person I hurt to 'buy' my way out.", ru: "Сделать что-то хорошее для человека, которого я обидел, чтобы «откупиться»." }, weight: { '2': 2, 'Pride': 1 }, logic: "Type 2: Seduction." },
      { text: { en: "To ignore it and hope it goes away.", ru: "Игнорировать это и надеяться, что все пройдет само." }, weight: { '9': 2, 'Sloth': 1 }, logic: "Type 9: Narcotization." }
    ]
  },
  {
    id: 'p2_6',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Power'?",
      ru: "Каковы ваши отношения с «Властью»?"
    },
    options: [
      { text: { en: "I want it to protect myself and those I care about.", ru: "Я хочу ее, чтобы защитить себя и тех, кто мне дорог." }, weight: { '8': 2, 'SP': 1 }, logic: "Type 8: Protection." },
      { text: { en: "I'm afraid of it; it feels corrupting.", ru: "Я боюсь ее; она кажется развращающей." }, weight: { '6': 2, '1': 1 }, logic: "Type 6/1: Moral concern." },
      { text: { en: "I want it to be admired and respected.", ru: "Я хочу ее, чтобы мной восхищались и уважали." }, weight: { '3': 2, 'SO': 1 }, logic: "Type 3: Prestige." },
      { text: { en: "I don't want it; it's too much responsibility.", ru: "Я не хочу ее; это слишком большая ответственность." }, weight: { '9': 2, '5': 1 }, logic: "Type 9/5: Avoidance." }
    ]
  },
  {
    id: 'p2_7',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "When you are in a new environment, you...",
      ru: "В новой обстановке вы..."
    },
    options: [
      { text: { en: "Observe from a distance before engaging.", ru: "Наблюдаете со стороны, прежде чем вступить в контакт." }, weight: { '5': 2, 'Avarice': 1 }, logic: "Type 5: Detachment." },
      { text: { en: "Immediately try to find the most influential person.", ru: "Сразу пытаетесь найти самого влиятельного человека." }, weight: { '3': 2, '6': 1 }, logic: "Type 3/6: Orientation." },
      { text: { en: "Try to make everyone feel comfortable and happy.", ru: "Пытаетесь сделать так, чтобы всем было комфортно и весело." }, weight: { '2': 2, '7': 1 }, logic: "Type 2/7: Positive outlook." },
      { text: { en: "Feel a sense of dread and want to leave.", ru: "Чувствуете тревогу и хотите уйти." }, weight: { '6': 2, '4': 1 }, logic: "Type 6/4: Withdrawal." }
    ]
  },
  {
    id: 'p2_8',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Money' is...",
      ru: "Ваше отношение к «Деньгам» — это..."
    },
    options: [
      { text: { en: "A tool for security and independence.", ru: "Инструмент для безопасности и независимости." }, weight: { '6': 1, '8': 1, 'SP': 1 }, logic: "Security." },
      { text: { en: "A way to show my status and success.", ru: "Способ показать свой статус и успех." }, weight: { '3': 2, 'Vanity': 1 }, logic: "Image." },
      { text: { en: "Something I hoard to avoid being dependent on others.", ru: "То, что я коплю, чтобы не зависеть от других." }, weight: { '5': 2, 'Avarice': 1 }, logic: "Retention." },
      { text: { en: "Something I spend to buy experiences and pleasure.", ru: "То, что я трачу, чтобы покупать впечатления и удовольствие." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Stimulation." }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_6',
    phase: 2,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Pick your 'Element':",
      ru: "Выберите вашу «Стихию»:"
    },
    options: [
      { text: { en: "Fire", ru: "Огонь" }, weight: { '8': 1, '2': 1, 'SX': 1 } },
      { text: { en: "Water", ru: "Вода" }, weight: { '9': 1, '4': 1, 'SO': 1 } },
      { text: { en: "Earth", ru: "Земля" }, weight: { '1': 1, '5': 1, 'SP': 1 } },
      { text: { en: "Air", ru: "Воздух" }, weight: { '7': 1, '3': 1, '6': 1 } }
    ]
  },

  // --- PHASE 3 CONTINUED: DIFFERENTIAL DIAGNOSIS ---
  {
    id: 'p3_8',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are criticized, you...",
      ru: "Когда вас критикуют, вы..."
    },
    options: [
      { text: { en: "Feel a deep sense of shame and worthlessness.", ru: "Чувствуете глубокий стыд и никчемность." }, weight: { '4': 2, '3': 1 }, logic: "Shame." },
      { text: { en: "Immediately defend yourself and attack back.", ru: "Сразу защищаетесь и атакуете в ответ." }, weight: { '8': 2, '1': 1 }, logic: "Defensiveness." },
      { text: { en: "Try to understand the criticism and improve.", ru: "Пытаетесь понять критику и стать лучше." }, weight: { '1': 2, '6': 1 }, logic: "Improvement." },
      { text: { en: "Dismiss it as irrelevant or wrong.", ru: "Отметаете это как неважное или ошибочное." }, weight: { '7': 2, 'Pride': 1 }, logic: "Dismissal." }
    ]
  },
  {
    id: 'p3_9',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Time' is...",
      ru: "Ваше отношение ко «Времени» — это..."
    },
    options: [
      { text: { en: "I'm always running out of it; there's too much to do.", ru: "Мне всегда его не хватает; нужно так много всего успеть." }, weight: { '3': 1, '7': 1, '1': 1 }, logic: "Pressure." },
      { text: { en: "I try to ignore it and live in the moment.", ru: "Я пытаюсь игнорировать его и жить моментом." }, weight: { '9': 2, '7': 1 }, logic: "Avoidance." },
      { text: { en: "I'm always looking back at the past with nostalgia.", ru: "Я всегда оглядываюсь в прошлое с ностальгией." }, weight: { '4': 2, 'Envy': 1 }, logic: "Nostalgia." },
      { text: { en: "I'm always planning for the future to avoid surprises.", ru: "Я всегда планирую будущее, чтобы избежать сюрпризов." }, weight: { '6': 2, 'Fear': 1 }, logic: "Planning." }
    ]
  },
  {
    id: 'p3_10',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in love, you...",
      ru: "Когда вы влюблены, вы..."
    },
    options: [
      { text: { en: "Lose yourself in the other person.", ru: "Теряете себя в другом человеке." }, weight: { '9': 2, 'SX': 2 }, logic: "Merging." },
      { text: { en: "Try to control the other person to feel secure.", ru: "Пытаетесь контролировать другого человека, чтобы чувствовать себя в безопасности." }, weight: { '8': 1, '6': 1, '2': 1 }, logic: "Control." },
      { text: { en: "Feel a sense of dread that they will leave you.", ru: "Чувствуете страх, что они вас бросят." }, weight: { '6': 2, '4': 1 }, logic: "Anxiety." },
      { text: { en: "Try to be the most perfect partner possible.", ru: "Пытаетесь быть самым идеальным партнером." }, weight: { '1': 1, '3': 1, '2': 1 }, logic: "Perfection." }
    ]
  },
  {
    id: 'p3_11',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Anger'?",
      ru: "Каковы ваши отношения с «Гневом»?"
    },
    options: [
      { text: { en: "I express it directly and forcefully.", ru: "Я выражаю его прямо и властно." }, weight: { '8': 2, 'Lust': 1 }, logic: "Direct expression." },
      { text: { en: "I suppress it and feel resentful instead.", ru: "Я подавляю его и вместо этого чувствую обиду." }, weight: { '1': 2, 'Anger': 1 }, logic: "Suppression." },
      { text: { en: "I'm afraid of it and try to avoid it.", ru: "Я боюсь его и стараюсь избегать." }, weight: { '9': 2, '6': 1 }, logic: "Avoidance." },
      { text: { en: "I use it to get what I want.", ru: "Я использую его, чтобы получить то, что хочу." }, weight: { '2': 1, '3': 1, '8': 1 }, logic: "Manipulation." }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_7',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Pick your 'Mask':",
      ru: "Выберите вашу «Маску»:"
    },
    options: [
      { text: { en: "Smiling Face", ru: "Улыбающееся лицо" }, weight: { '2': 1, '7': 1, '3': 1 } },
      { text: { en: "Stern Face", ru: "Суровое лицо" }, weight: { '1': 1, '8': 1, '6': 1 } },
      { text: { en: "Sad Face", ru: "Грустное лицо" }, weight: { '4': 1, '6': 1 } },
      { text: { en: "Blank Face", ru: "Безразличное лицо" }, weight: { '5': 1, '9': 1 } }
    ]
  },

  // --- PHASE 3: FINAL DEEP DIVE ---
  {
    id: 'p3_12',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are alone, you...",
      ru: "Когда вы одни, вы..."
    },
    options: [
      { text: { en: "Feel a sense of peace and freedom.", ru: "Чувствуете покой и свободу." }, weight: { '5': 2, '9': 1 }, logic: "Autonomy." },
      { text: { en: "Feel a sense of loneliness and emptiness.", ru: "Чувствуете одиночество и пустоту." }, weight: { '4': 2, '2': 1 }, logic: "Lack." },
      { text: { en: "Immediately start planning your next move.", ru: "Сразу начинаете планировать свой следующий шаг." }, weight: { '3': 2, '7': 1 }, logic: "Activity." },
      { text: { en: "Feel a sense of anxiety and worry.", ru: "Чувствуете тревогу и беспокойство." }, weight: { '6': 2, '1': 1 }, logic: "Anxiety." }
    ]
  },
  {
    id: 'p3_13',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Death' is...",
      ru: "Ваше отношение к «Смерти» — это..."
    },
    options: [
      { text: { en: "Something I try to ignore and live life to the fullest.", ru: "То, что я стараюсь игнорировать и жить полной жизнью." }, weight: { '7': 2, '9': 1 }, logic: "Avoidance." },
      { text: { en: "Something I'm fascinated by and want to understand.", ru: "То, что меня очаровывает и что я хочу понять." }, weight: { '5': 1, '4': 1 }, logic: "Curiosity." },
      { text: { en: "Something I'm terrified of and want to avoid.", ru: "То, чего я ужасно боюсь и хочу избежать." }, weight: { '6': 2, 'Fear': 1 }, logic: "Fear." },
      { text: { en: "Something I'm prepared for and accept as inevitable.", ru: "То, к чему я готов и что принимаю как неизбежное." }, weight: { '1': 1, '8': 1 }, logic: "Acceptance." }
    ]
  },
  {
    id: 'p3_14',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a crowd, you...",
      ru: "В толпе вы..."
    },
    options: [
      { text: { en: "Feel energized and alive.", ru: "Чувствуете прилив энергии и жизни." }, weight: { '7': 1, '2': 1, 'SO': 1 }, logic: "Stimulation." },
      { text: { en: "Feel overwhelmed and want to escape.", ru: "Чувствуете перегрузку и хотите сбежать." }, weight: { '5': 2, '6': 1 }, logic: "Withdrawal." },
      { text: { en: "Try to find a way to stand out.", ru: "Пытаетесь найти способ выделиться." }, weight: { '3': 2, '4': 1 }, logic: "Image." },
      { text: { en: "Try to blend in and be unnoticed.", ru: "Пытаетесь слиться с толпой и быть незаметным." }, weight: { '9': 2, '6': 1 }, logic: "Anonymity." }
    ]
  },
  {
    id: 'p3_15',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "How does the concept of 'Achievement' resonate in your inner world?",
      ru: "Как концепция «Достижения» отзывается в вашем внутреннем мире?"
    },
    options: [
      { text: { en: "It is the only mirror in which I can see a worthy reflection.", ru: "Это единственное зеркало, в котором я вижу достойное отражение." }, weight: { '3': 2, 'Vanity': 1 }, logic: "Image identification." },
      { text: { en: "It feels like a relentless demand that ignores my true essence.", ru: "Это ощущается как неумолимое требование, игнорирующее мою суть." }, weight: { '4': 1, '9': 1 }, logic: "Resistance to external standards." },
      { text: { en: "It is a way to justify my existence and place in the hierarchy.", ru: "Это способ оправдать свое существование и место в иерархии." }, weight: { '1': 1, '6': 1, '2': 1 }, logic: "Validation through duty/service." },
      { text: { en: "It is a strategic necessity to ensure my autonomy and power.", ru: "Это стратегическая необходимость для обеспечения моей автономии и силы." }, weight: { '8': 2, 'Lust': 1 }, logic: "Power/Autonomy." }
    ]
  },

  // --- IMPLICIT TASKS (SPEED) ---
  {
    id: 'imp_8',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Choose the landscape that matches your current internal state:",
      ru: "Выберите пейзаж, который созвучен вашему внутреннему состоянию:"
    },
    options: [
      { text: { en: "A vast, silent desert at dusk", ru: "Бескрайняя безмолвная пустыня в сумерках" }, weight: { '5': 1, '4': 1 } },
      { text: { en: "A high-speed train cutting through a neon city", ru: "Скоростной поезд, разрезающий неоновый мегаполис" }, weight: { '3': 1, '8': 1 } },
      { text: { en: "A fortress with many hidden corridors", ru: "Крепость с множеством потайных коридоров" }, weight: { '6': 1, '1': 1 } },
      { text: { en: "A sun-drenched garden with no fences", ru: "Залитый солнцем сад без оград и заборов" }, weight: { '9': 1, '7': 1 } }
    ]
  },

  // --- FINAL PHASE: EXHAUSTIVE DIFFERENTIATION ---
  {
    id: 'p3_16',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are stressed, you...",
      ru: "В стрессе вы..."
    },
    options: [
      { text: { en: "Become more rigid and controlling.", ru: "Становитесь более жестким и контролирующим." }, weight: { '1': 2, '6': 1 }, logic: "Rigidity." },
      { text: { en: "Become more emotional and reactive.", ru: "Становитесь более эмоциональным и реактивным." }, weight: { '4': 1, '2': 1, '8': 1 }, logic: "Reactivity." },
      { text: { en: "Become more detached and analytical.", ru: "Становитесь более отстраненным и аналитичным." }, weight: { '5': 2, 'Avarice': 1 }, logic: "Detachment." },
      { text: { en: "Become more scattered and unfocused.", ru: "Становитесь более рассеянным и расфокусированным." }, weight: { '7': 2, '9': 1 }, logic: "Scattering." }
    ]
  },
  {
    id: 'p3_17',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Beauty' is...",
      ru: "Ваше отношение к «Красоте» — это..."
    },
    options: [
      { text: { en: "Something I strive to create and embody.", ru: "То, что я стремлюсь создавать и воплощать." }, weight: { '4': 2, '3': 1 }, logic: "Image." },
      { text: { en: "Something I admire from a distance.", ru: "То, чем я восхищаюсь издалека." }, weight: { '5': 1, '9': 1 }, logic: "Observation." },
      { text: { en: "Something I use to attract and charm others.", ru: "То, что я использую, чтобы привлекать и очаровывать других." }, weight: { '2': 2, 'Pride': 1 }, logic: "Seduction." },
      { text: { en: "Something that feels superficial and unimportant.", ru: "То, что кажется поверхностным и неважным." }, weight: { '8': 1, '1': 1, '6': 1 }, logic: "Rejection." }
    ]
  },
  {
    id: 'p3_18',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a crisis, you...",
      ru: "В кризисе вы..."
    },
    options: [
      { text: { en: "Take charge and lead others.", ru: "Берете на себя ответственность и ведете других." }, weight: { '8': 2, '3': 1 }, logic: "Leadership." },
      { text: { en: "Look for someone to tell you what to do.", ru: "Ищете кого-то, кто скажет вам, что делать." }, weight: { '6': 2, '9': 1 }, logic: "Guidance." },
      { text: { en: "Withdraw and try to figure it out on your own.", ru: "Уходите в себя и пытаетесь разобраться самостоятельно." }, weight: { '5': 2, '1': 1 }, logic: "Self-reliance." },
      { text: { en: "Try to find the silver lining and stay positive.", ru: "Пытаетесь найти светлую сторону и оставаться позитивным." }, weight: { '7': 2, '2': 1 }, logic: "Optimism." }
    ]
  },
  {
    id: 'p3_19',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Truth'?",
      ru: "Каковы ваши отношения с «Правдой»?"
    },
    options: [
      { text: { en: "It's absolute and must be defended at all costs.", ru: "Она абсолютна и должна защищаться любой ценой." }, weight: { '1': 2, '6': 1 }, logic: "Absolutism." },
      { text: { en: "It's relative and depends on the situation.", ru: "Она относительна и зависит от ситуации." }, weight: { '7': 2, '3': 1 }, logic: "Relativism." },
      { text: { en: "It's something I'm always searching for.", ru: "Это то, что я всегда ищу." }, weight: { '5': 2, '4': 1 }, logic: "Search." },
      { text: { en: "It's something I use to my advantage.", ru: "Это то, что я использую в своих интересах." }, weight: { '8': 1, '2': 1, '3': 1 }, logic: "Manipulation." }
    ]
  },
  {
    id: 'p3_20',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are happy, you...",
      ru: "Когда вы счастливы, вы..."
    },
    options: [
      { text: { en: "Want to share it with everyone.", ru: "Хотите поделиться этим со всеми." }, weight: { '7': 1, '2': 1, 'SO': 1 }, logic: "Sharing." },
      { text: { en: "Keep it to yourself to avoid losing it.", ru: "Держите это при себе, чтобы не потерять." }, weight: { '5': 2, 'SP': 1 }, logic: "Retention." },
      { text: { en: "Feel a sense of dread that it won't last.", ru: "Чувствуете страх, что это не продлится долго." }, weight: { '6': 2, '4': 1 }, logic: "Anxiety." },
      { text: { en: "Feel that you finally deserve it.", ru: "Чувствуете, что наконец-то заслужили это." }, weight: { '1': 1, '3': 1, '8': 1 }, logic: "Deserving." }
    ]
  },

  // --- FINAL IMPLICIT TASKS ---
  {
    id: 'imp_9',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Pick your 'End':",
      ru: "Выберите ваш «Конец»:"
    },
    options: [
      { text: { en: "Sunset", ru: "Закат" }, weight: { '4': 1, '9': 1 } },
      { text: { en: "Explosion", ru: "Взрыв" }, weight: { '8': 1, '7': 1 } },
      { text: { en: "Fading Out", ru: "Затухание" }, weight: { '5': 1, '6': 1 } },
      { text: { en: "Completion", ru: "Завершение" }, weight: { '1': 1, '3': 1 } }
    ]
  },
  {
    id: 'imp_10',
    phase: 3,
    type: 'implicit',
    timeout: 7000,
    text: {
      en: "Pick your 'Beginning':",
      ru: "Выберите ваше «Начало»:"
    },
    options: [
      { text: { en: "Sunrise", ru: "Рассвет" }, weight: { '7': 1, '2': 1 } },
      { text: { en: "Birth", ru: "Рождение" }, weight: { '9': 1, '4': 1 } },
      { text: { en: "Seed", ru: "Семя" }, weight: { '5': 1, '1': 1 } },
      { text: { en: "Spark", ru: "Искра" }, weight: { '8': 1, '3': 1, '6': 1 } }
    ]
  },

  // --- FINAL BATCH: SUBTYPES & COUNTER-TYPES ---
  {
    id: 'p2_9',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "In your work, you are most driven by...",
      ru: "В работе вами больше всего движет..."
    },
    options: [
      { text: { en: "The desire to be the best and most efficient.", ru: "Желание быть лучшим и самым эффективным." }, weight: { '3': 2, 'SP': 2 }, logic: "Self-Preservation 3: Efficiency." },
      { text: { en: "The need to follow the rules and do things correctly.", ru: "Потребность следовать правилам и делать все правильно." }, weight: { '1': 2, 'SO': 2 }, logic: "Social 1: Rigidity." },
      { text: { en: "The urge to express my unique vision and depth.", ru: "Порыв выразить свое уникальное видение и глубину." }, weight: { '4': 2, 'SX': 2 }, logic: "Sexual 4: Competition." },
      { text: { en: "The wish to be helpful and indispensable to the team.", ru: "Желание быть полезным и незаменимым для команды." }, weight: { '2': 2, 'SO': 2 }, logic: "Social 2: Ambition." }
    ]
  },
  {
    id: 'p2_10',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Physical Needs' is...",
      ru: "Ваше отношение к «Физическим потребностям» — это..."
    },
    options: [
      { text: { en: "I often ignore them when I'm focused on a goal.", ru: "Я часто игнорирую их, когда сосредоточен на цели." }, weight: { '3': 1, '1': 1, '8': 1 }, logic: "Goal-orientation." },
      { text: { en: "I'm hyper-aware of them and always trying to satisfy them.", ru: "Я гипер-осознаю их и всегда стараюсь их удовлетворить." }, weight: { 'SP': 2, '8': 1, '7': 1 }, logic: "Self-Preservation." },
      { text: { en: "I use them as a way to escape from emotional pain.", ru: "Я использую их как способ убежать от эмоциональной боли." }, weight: { '9': 1, '7': 1, 'Narcotization': 1 }, logic: "Narcotization." },
      { text: { en: "I feel guilty for having them at all.", ru: "Я чувствую вину за то, что они у меня вообще есть." }, weight: { '1': 2, '4': 1 }, logic: "Suppression." }
    ]
  },
  {
    id: 'p3_21',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a leadership position, you...",
      ru: "Находясь на руководящей позиции, вы..."
    },
    options: [
      { text: { en: "Lead by example and expect perfection.", ru: "Ведете за собой личным примером и ожидаете совершенства." }, weight: { '1': 2, 'SO': 1 }, logic: "Social 1." },
      { text: { en: "Lead by charm and making people feel special.", ru: "Ведете за собой с помощью обаяния и заставляя людей чувствовать себя особенными." }, weight: { '2': 2, 'SO': 1 }, logic: "Social 2." },
      { text: { en: "Lead by being the most competent and knowledgeable.", ru: "Ведете за собой, будучи самым компетентным и знающим." }, weight: { '5': 2, 'SO': 1 }, logic: "Social 5." },
      { text: { en: "Lead by direct force and making tough decisions.", ru: "Ведете за собой прямой силой и принимая жесткие решения." }, weight: { '8': 2, 'SO': 1 }, logic: "Social 8." }
    ]
  },
  {
    id: 'p3_22',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Tradition' is...",
      ru: "Ваше отношение к «Традициям» — это..."
    },
    options: [
      { text: { en: "Something to be respected and preserved.", ru: "То, что нужно уважать и сохранять." }, weight: { '1': 1, '6': 1, 'SO': 1 }, logic: "Preservation." },
      { text: { en: "Something to be challenged and changed.", ru: "То, что нужно подвергать сомнению и менять." }, weight: { '8': 1, '7': 1, '4': 1 }, logic: "Change." },
      { text: { en: "Something I use to feel a sense of belonging.", ru: "То, что я использую, чтобы чувствовать принадлежность." }, weight: { '9': 1, '6': 1, 'SO': 1 }, logic: "Belonging." },
      { text: { en: "Something that feels restrictive and boring.", ru: "То, что кажется ограничивающим и скучным." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Freedom." }
    ]
  },
  {
    id: 'p3_23',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a romantic relationship, you most fear...",
      ru: "В романтических отношениях вы больше всего боитесь..."
    },
    options: [
      { text: { en: "Losing your independence.", ru: "Потери независимости." }, weight: { '5': 2, '8': 1 }, logic: "Autonomy." },
      { text: { en: "Being rejected and left alone.", ru: "Того, что вас отвергнут и оставят одного." }, weight: { '2': 2, '6': 1, '4': 1 }, logic: "Rejection." },
      { text: { en: "Not being 'good enough' for the other person.", ru: "Того, что вы «недостаточно хороши» для другого человека." }, weight: { '1': 1, '3': 1, '4': 1 }, logic: "Inadequacy." },
      { text: { en: "The relationship becoming boring and stagnant.", ru: "Того, что отношения станут скучными и застойными." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Stagnation." }
    ]
  },
  {
    id: 'p3_24',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Grief'?",
      ru: "Каковы ваши отношения с «Горем»?"
    },
    options: [
      { text: { en: "I immerse myself in it and let it transform me.", ru: "Я погружаюсь в него и позволяю ему трансформировать меня." }, weight: { '4': 2, 'Envy': 1 }, logic: "Transformation." },
      { text: { en: "I try to avoid it and stay positive.", ru: "Я стараюсь избегать его и оставаться позитивным." }, weight: { '7': 2, '9': 1 }, logic: "Avoidance." },
      { text: { en: "I analyze it to understand why it's happening.", ru: "Я анализирую его, чтобы понять, почему это происходит." }, weight: { '5': 2, '6': 1 }, logic: "Analysis." },
      { text: { en: "I use it as a source of strength and determination.", ru: "Я использую его как источник силы и решимости." }, weight: { '8': 1, '1': 1, '3': 1 }, logic: "Strength." }
    ]
  },
  {
    id: 'p3_25',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a group, you most want to be...",
      ru: "В группе вы больше всего хотите быть..."
    },
    options: [
      { text: { en: "The most respected and influential.", ru: "Самым уважаемым и влиятельным." }, weight: { '3': 1, '8': 1, 'SO': 1 }, logic: "Influence." },
      { text: { en: "The most liked and appreciated.", ru: "Самым любимым и ценимым." }, weight: { '2': 2, 'SO': 1 }, logic: "Affection." },
      { text: { en: "The most reliable and helpful.", ru: "Самым надежным и полезным." }, weight: { '6': 1, '1': 1, 'SO': 1 }, logic: "Reliability." },
      { text: { en: "The most unique and authentic.", ru: "Самым уникальным и аутентичным." }, weight: { '4': 2, 'SO': 1 }, logic: "Authenticity." }
    ]
  },
  {
    id: 'p3_26',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "Your relationship with 'Authority' is...",
      ru: "Ваше отношение к «Авторитету» — это..."
    },
    options: [
      { text: { en: "I seek it to feel secure.", ru: "Я ищу его, чтобы чувствовать себя в безопасности." }, weight: { '6': 2, 'Fear': 1 }, logic: "Security." },
      { text: { en: "I challenge it to feel powerful.", ru: "Я бросаю ему вызов, чтобы чувствовать себя сильным." }, weight: { '8': 2, 'Lust': 1 }, logic: "Power." },
      { text: { en: "I ignore it to feel free.", ru: "Я игнорирую его, чтобы чувствовать себя свободным." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Freedom." },
      { text: { en: "I try to become it to feel correct.", ru: "Я пытаюсь стать им, чтобы чувствовать себя правым." }, weight: { '1': 2, 'Anger': 1 }, logic: "Correctness." }
    ]
  },
  {
    id: 'p3_27',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a conflict, you most fear...",
      ru: "В конфликте вы больше всего боитесь..."
    },
    options: [
      { text: { en: "Losing control of the situation.", ru: "Потери контроля над ситуацией." }, weight: { '8': 1, '1': 1, '3': 1 }, logic: "Control." },
      { text: { en: "Being seen as 'bad' or 'wrong'.", ru: "Того, что вас увидят «плохим» или «неправым»." }, weight: { '1': 2, '2': 1, '6': 1 }, logic: "Morality." },
      { text: { en: "Being rejected and abandoned.", ru: "Того, что вас отвергнут и бросят." }, weight: { '2': 2, '4': 1, '9': 1 }, logic: "Abandonment." },
      { text: { en: "The conflict escalating and becoming dangerous.", ru: "Того, что конфликт обострится и станет опасным." }, weight: { '6': 2, '9': 1 }, logic: "Danger." }
    ]
  },
  {
    id: 'p3_28',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "What is your relationship with 'Joy'?",
      ru: "Каковы ваши отношения с «Радостью»?"
    },
    options: [
      { text: { en: "I seek it at all costs.", ru: "Я ищу ее любой ценой." }, weight: { '7': 2, 'Gluttony': 1 }, logic: "Stimulation." },
      { text: { en: "I'm suspicious of it; it feels too good to be true.", ru: "Я отношусь к ней с подозрением; она кажется слишком хорошей, чтобы быть правдой." }, weight: { '6': 2, '4': 1 }, logic: "Suspicion." },
      { text: { en: "I feel I must earn it through hard work.", ru: "Я чувствую, что должен заслужить ее упорным трудом." }, weight: { '1': 1, '3': 1, 'SP': 1 }, logic: "Effort." },
      { text: { en: "I use it to mask my inner pain.", ru: "Я использую ее, чтобы скрыть свою внутреннюю боль." }, weight: { '7': 1, '2': 1, '3': 1 }, logic: "Masking." }
    ]
  },
  {
    id: 'p3_29',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "When you are in a new group, you most want to...",
      ru: "В новой группе вы больше всего хотите..."
    },
    options: [
      { text: { en: "Understand the hierarchy and your place in it.", ru: "Понять иерархию и свое место в ней." }, weight: { '6': 1, '3': 1, '8': 1 }, logic: "Orientation." },
      { text: { en: "Make a good impression and be liked.", ru: "Произвести хорошее впечатление и понравиться." }, weight: { '3': 2, '2': 1 }, logic: "Image." },
      { text: { en: "Find someone you can connect with deeply.", ru: "Найти кого-то, с кем можно глубоко связаться." }, weight: { 'SX': 2, '4': 1, '2': 1 }, logic: "Connection." },
      { text: { en: "Remain unnoticed and observe.", ru: "Остаться незамеченным и наблюдать." }, weight: { '5': 2, '9': 1 }, logic: "Observation." }
    ]
  },

  // --- PHASE 4: SPECIAL BLOCKS (CAT-TRIGGERED) ---

  // Ranking Example
  {
    id: 'rank_1',
    phase: 4,
    type: 'ranking',
    tags: ['3', '1', '8', '5'],
    text: {
      en: "Rank these reactions to failure from 'Most like me' to 'Least like me':",
      ru: "Расставьте эти реакции на неудачу от «Самой близкой» до «Самой чуждой»:"
    },
    options: [
      { text: { en: "Immediately look for a way to fix the image and show success.", ru: "Немедленно искать способ исправить имидж и показать успех." }, weight: { '3': 2 } },
      { text: { en: "Analyze what went wrong morally or technically to avoid it next time.", ru: "Анализировать, что пошло не так морально или технически, чтобы избежать этого в следующий раз." }, weight: { '1': 2 } },
      { text: { en: "Get angry at the obstacles and push harder.", ru: "Разозлиться на препятствия и надавить сильнее." }, weight: { '8': 2 } },
      { text: { en: "Withdraw to process the information and minimize energy loss.", ru: "Уйти в себя, чтобы переработать информацию и минимизировать потерю энергии." }, weight: { '5': 2 } }
    ]
  },

  // Paired Comparison Example
  {
    id: 'pair_1',
    phase: 4,
    type: 'paired',
    tags: ['4', '2'],
    text: {
      en: "Which is more unbearable for you?",
      ru: "Что для вас более невыносимо?"
    },
    options: [
      { text: { en: "Being ordinary and unnoticed.", ru: "Быть обычным и незамеченным." }, weight: { '4': 2 }, logic: "Envy/Uniqueness" },
      { text: { en: "Being unloved and unnecessary.", ru: "Быть нелюбимым и ненужным." }, weight: { '2': 2 }, logic: "Pride/Seduction" }
    ]
  },

  // Retrospective Question
  {
    id: 'retro_1',
    phase: 4,
    type: 'ipsative',
    isRetrospective: true,
    text: {
      en: "Think back to when you were 15. How did you react to authority?",
      ru: "Вспомните себя в 15 лет. Как вы реагировали на авторитеты?"
    },
    options: [
      { text: { en: "Rebelled openly to test their strength.", ru: "Открыто бунтовал, чтобы проверить их силу." }, weight: { '8': 2 } },
      { text: { en: "Tried to be the best student to gain approval.", ru: "Старался быть лучшим учеником, чтобы получить одобрение." }, weight: { '3': 2 } },
      { text: { en: "Questioned their motives and looked for hidden agendas.", ru: "Ставал под сомнение их мотивы и искал скрытые цели." }, weight: { '6': 2 } },
      { text: { en: "Ignored them and lived in my own world.", ru: "Игнорировал их и жил в своем собственном мире." }, weight: { '9': 2, '5': 1 } }
    ]
  },

  // Mirror Question (Part 1)
  {
    id: 'mirror_1_a',
    phase: 4,
    type: 'ipsative',
    text: {
      en: "I often feel that I must be strong to survive.",
      ru: "Я часто чувствую, что должен быть сильным, чтобы выжить."
    },
    options: [
      { text: { en: "Yes, absolutely.", ru: "Да, абсолютно." }, weight: { '8': 2 } },
      { text: { en: "Not really.", ru: "Не совсем." }, weight: { '9': 1 } }
    ]
  },

  // Mirror Question (Part 2)
  {
    id: 'mirror_1_b',
    phase: 4,
    type: 'ipsative',
    mirrorOf: 'mirror_1_a',
    text: {
      en: "People who show weakness are often taken advantage of.",
      ru: "Людьми, которые проявляют слабость, часто пользуются."
    },
    options: [
      { text: { en: "I agree.", ru: "Я согласен." }, weight: { '8': 2 } },
      { text: { en: "It depends.", ru: "Зависит от ситуации." }, weight: { '9': 1 } }
    ]
  },

  // Counter-type Trap: Social 3
  {
    id: 'trap_so3',
    phase: 4,
    type: 'ipsative',
    tags: ['3', '1'],
    text: {
      en: "Is it more important to be truly good or to be seen as successful?",
      ru: "Что важнее: быть по-настоящему хорошим или считаться успешным?"
    },
    options: [
      { text: { en: "Being truly good and ethical.", ru: "Быть по-настоящему хорошим и этичным." }, weight: { '1': 1, '3_SO': 2 }, logic: "SO3 often identifies with being 'good' to achieve success." },
      { text: { en: "Achieving visible results and impact.", ru: "Достижение видимых результатов и влияния." }, weight: { '3': 2 } }
    ]
  },

  // Wings & Arrows
  {
    id: 'wing_8',
    phase: 4,
    type: 'ipsative',
    tags: ['8'],
    text: {
      en: "When you are under extreme stress, do you...",
      ru: "Когда вы находитесь в состоянии сильного стресса, вы..."
    },
    options: [
      { text: { en: "Become quiet, withdrawn, and analytical.", ru: "Становитесь тихим, замкнутым и аналитичным." }, weight: { '8_to_5': 2 }, logic: "8 disintegrating to 5" },
      { text: { en: "Become more aggressive and controlling.", ru: "Становитесь более агрессивным и контролирующим." }, weight: { '8': 1 } }
    ]
  },

  // --- NEW FORMATS (20 QUESTIONS) ---
  
  // Q-Sort (1 question with 9 statements)
  {
    id: 'qsort_1',
    phase: 2,
    type: 'q-sort',
    text: {
      en: "Sort these statements based on how much they resonate with you:",
      ru: "Распределите эти утверждения по степени их соответствия вам:"
    },
    statements: [
      { en: "I often feel that I am missing something essential that others have.", ru: "Я часто чувствую, что мне не хватает чего-то важного, что есть у других.", weight: { '4': 2 } },
      { en: "I must be strong and in control to avoid being used.", ru: "Я должен быть сильным и все контролировать, чтобы мной не воспользовались.", weight: { '8': 2 } },
      { en: "I need to be perfect to be worthy of respect.", ru: "Мне нужно быть совершенным, чтобы заслуживать уважения.", weight: { '1': 2 } },
      { en: "I often prioritize others' needs over my own to maintain harmony.", ru: "Я часто ставлю нужды других выше своих, чтобы сохранить гармонию.", weight: { '9': 2 } },
      { en: "I seek security and guidance from trusted authorities.", ru: "Я ищу безопасности и руководства у доверенных авторитетов.", weight: { '6': 2 } },
      { en: "I want to be admired for my achievements and success.", ru: "Я хочу, чтобы мной восхищались за мои достижения и успех.", weight: { '3': 2 } },
      { en: "I need to understand everything before I can act.", ru: "Мне нужно все понять, прежде чем я смогу действовать.", weight: { '5': 2 } },
      { en: "I am always looking for the next exciting experience.", ru: "Я всегда ищу следующий захватывающий опыт.", weight: { '7': 2 } },
      { en: "I feel a need to be helpful and indispensable to others.", ru: "Я чувствую потребность быть полезным и незаменимым для других.", weight: { '2': 2 } }
    ],
    options: []
  },

  // Sentence Completion (3 questions)
  {
    id: 'sc_1',
    phase: 2,
    type: 'sentence-completion',
    text: {
      en: "Complete the sentence: 'When I am not noticed, I...'",
      ru: "Закончите предложение: «Когда меня не замечают, я...»"
    },
    options: []
  },
  {
    id: 'sc_2',
    phase: 2,
    type: 'sentence-completion',
    text: {
      en: "Complete the sentence: 'The worst thing is when...'",
      ru: "Закончите предложение: «Хуже всего, когда...»"
    },
    options: []
  },
  {
    id: 'sc_3',
    phase: 2,
    type: 'sentence-completion',
    text: {
      en: "Complete the sentence: 'In a new group, I usually...'",
      ru: "Закончите предложение: «В новой группе я обычно...»"
    },
    options: []
  },

  // Image Choice (3 questions)
  {
    id: 'img_1',
    phase: 1,
    type: 'image-choice',
    text: {
      en: "Which space feels more like your internal world?",
      ru: "Какое пространство больше похоже на ваш внутренний мир?"
    },
    options: [
      { 
        imageUrl: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Vast Desert", ru: "Бескрайняя пустыня" },
        likelihoods: { '5_SP': 1.5, '4_SP': 1.3, '9_SP': 1.2 },
        weight: { '5': 1 }
      },
      { 
        imageUrl: "https://images.unsplash.com/photo-1513512147375-5357c31395c6?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Cozy Clutter", ru: "Уютный беспорядок" },
        likelihoods: { '7_SP': 1.5, '2_SP': 1.3, '6_SP': 1.2 },
        weight: { '7': 1 }
      }
    ]
  },
  {
    id: 'img_2',
    phase: 1,
    type: 'image-choice',
    text: {
      en: "Which texture resonates with your energy?",
      ru: "Какая текстура резонирует с вашей энергией?"
    },
    options: [
      { 
        imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Sharp Geometry", ru: "Острая геометрия" },
        likelihoods: { '1_SX': 1.5, '8_SX': 1.5, '3_SX': 1.3 },
        weight: { '1': 1, '8': 1 }
      },
      { 
        imageUrl: "https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Flowing Water", ru: "Текучая вода" },
        likelihoods: { '9_SX': 1.5, '4_SX': 1.5, '2_SX': 1.3 },
        weight: { '9': 1, '4': 1 }
      }
    ]
  },
  {
    id: 'img_3',
    phase: 1,
    type: 'image-choice',
    text: {
      en: "Which scene feels more 'true'?",
      ru: "Какая сцена кажется более «истинной»?"
    },
    options: [
      { 
        imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Solitary Mountain", ru: "Одинокая гора" },
        likelihoods: { '5_SO': 1.2, '4_SO': 1.2, '1_SO': 1.2, 'SP': 1.5 },
        weight: { '5': 1, '4': 1 }
      },
      { 
        imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800", 
        text: { en: "Vibrant Crowd", ru: "Яркая толпа" },
        likelihoods: { '7_SO': 1.5, '2_SO': 1.5, '3_SO': 1.5, 'SO': 1.5 },
        weight: { '7': 1, '2': 1 }
      }
    ]
  },

  // Projective: What irritates you (2 questions)
  {
    id: 'irr_1',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "What irritates you most in other people?",
      ru: "Что вас больше всего раздражает в других людях?"
    },
    options: [
      { text: { en: "Sloppiness and lack of discipline.", ru: "Небрежность и отсутствие дисциплины." }, weight: { '1': 2 }, likelihoods: { '1_SP': 1.5, '1_SO': 1.4 } },
      { text: { en: "Ingratitude and coldness.", ru: "Неблагодарность и холодность." }, weight: { '2': 2 }, likelihoods: { '2_SP': 1.5, '2_SX': 1.4 } },
      { text: { en: "Weakness and indecision.", ru: "Слабость и нерешительность." }, weight: { '8': 2 }, likelihoods: { '8_SP': 1.5, '8_SX': 1.4 } },
      { text: { en: "Superficiality and lack of depth.", ru: "Поверхностность и отсутствие глубины." }, weight: { '4': 2, '5': 1 }, likelihoods: { '4_SX': 1.5, '5_SO': 1.4 } }
    ]
  },
  {
    id: 'irr_2',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "Which behavior in others feels like a personal 'insult' to you?",
      ru: "Какое поведение окружающих кажется вам личным «оскорблением»?"
    },
    options: [
      { text: { en: "Being ignored or dismissed.", ru: "Когда меня игнорируют или не замечают." }, weight: { '3': 2, '2': 1 }, likelihoods: { '3_SO': 1.5, '2_SX': 1.4 } },
      { text: { en: "Being controlled or pressured.", ru: "Когда меня контролируют или давят." }, weight: { '8': 2, '5': 1 }, likelihoods: { '8_SP': 1.5, '5_SP': 1.4 } },
      { text: { en: "Being lied to or deceived.", ru: "Когда мне лгут или обманывают." }, weight: { '6': 2, '1': 1 }, likelihoods: { '6_SO': 1.5, '1_SP': 1.4 } },
      { text: { en: "Being forced to be 'normal' and ordinary.", ru: "Когда меня заставляют быть «нормальным» и обычным." }, weight: { '4': 2, '7': 1 }, likelihoods: { '4_SX': 1.5, '7_SX': 1.4 } }
    ]
  },

  // Contextual Differentiation (2 questions)
  {
    id: 'ctx_1',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "At work, when a major deadline is missed, your first reaction is...",
      ru: "На работе, когда важный дедлайн сорван, ваша первая реакция — это..."
    },
    options: [
      { text: { en: "To find who is responsible and fix the error.", ru: "Найти виновного и исправить ошибку." }, weight: { '1': 2, '8': 1 } },
      { text: { en: "To worry about the impact on my reputation.", ru: "Беспокоиться о том, как это скажется на моей репутации." }, weight: { '3': 2, '6': 1 } },
      { text: { en: "To try to smooth things over with the team.", ru: "Попытаться сгладить углы в коллективе." }, weight: { '9': 2, '2': 1 } },
      { text: { en: "To analyze why the system failed.", ru: "Проанализировать, почему система дала сбой." }, weight: { '5': 2, '6': 1 } }
    ]
  },
  {
    id: 'ctx_2',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "In a close relationship, when a conflict arises, your first reaction is...",
      ru: "В близких отношениях, когда возникает конфликт, ваша первая реакция — это..."
    },
    options: [
      { text: { en: "To withdraw and process my feelings alone.", ru: "Отстраниться и пережить чувства в одиночестве." }, weight: { '5': 2, '4': 1, '9': 1 } },
      { text: { en: "To immediately try to fix the connection.", ru: "Немедленно попытаться восстановить связь." }, weight: { '2': 2, '6': 1 } },
      { text: { en: "To confront the issue directly and intensely.", ru: "Прямо и интенсивно противостоять проблеме." }, weight: { '8': 2, 'SX': 1 } },
      { text: { en: "To use humor or distraction to lighten the mood.", ru: "Использовать юмор или отвлечение, чтобы разрядить обстановку." }, weight: { '7': 2, '9': 1 } }
    ]
  },

  // Childhood (2 questions)
  {
    id: 'child_1',
    phase: 2,
    type: 'ipsative',
    isRetrospective: true,
    text: {
      en: "At age 10-12, when things went wrong at home, you usually...",
      ru: "В 10-12 лет, когда дома что-то шло не так, вы обычно..."
    },
    options: [
      { text: { en: "Tried to be the 'perfect' child to not cause more trouble.", ru: "Старались быть «идеальным» ребенком, чтобы не создавать проблем." }, weight: { '1': 2, '3': 1 } },
      { text: { en: "Hid in my own world of books or imagination.", ru: "Прятались в своем мире книг или воображения." }, weight: { '5': 2, '4': 1, '9': 1 } },
      { text: { en: "Became rebellious or loud to get attention or control.", ru: "Становились бунтующим или громким, чтобы привлечь внимание или контроль." }, weight: { '8': 2, '7': 1 } },
      { text: { en: "Tried to help everyone and be the peacemaker.", ru: "Пытались всем помочь и быть миротворцем." }, weight: { '2': 2, '9': 1 } }
    ]
  },
  {
    id: 'child_2',
    phase: 2,
    type: 'ipsative',
    isRetrospective: true,
    text: {
      en: "As a child, what was your biggest 'secret' fear?",
      ru: "В детстве, каков был ваш самый большой «тайный» страх?"
    },
    options: [
      { text: { en: "Being abandoned or left alone.", ru: "Быть покинутым или остаться в одиночестве." }, weight: { '6': 2, '2': 1, '9': 1 } },
      { text: { en: "Being found out as 'not good enough' or 'bad'.", ru: "Что меня посчитают «недостаточно хорошим» или «плохим»." }, weight: { '1': 2, '3': 1 } },
      { text: { en: "Being overwhelmed by the world's demands.", ru: "Что требования мира поглотят меня." }, weight: { '5': 2, '4': 1 } },
      { text: { en: "Missing out on all the fun and excitement.", ru: "Пропустить все самое веселое и интересное." }, weight: { '7': 2 } }
    ]
  },

  // Social Dynamics (2 questions)
  {
    id: 'soc_1',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "You were criticized fairly. What happens an hour later?",
      ru: "Вас покритиковали справедливо. Что происходит через час?"
    },
    options: [
      { text: { en: "I am still replaying the scene, feeling a deep sense of shame.", ru: "Я все еще прокручиваю сцену, чувствуя глубокий стыд." }, weight: { '4': 2, '3': 1 } },
      { text: { en: "I have already integrated the feedback and am working on a fix.", ru: "Я уже учел замечания и работаю над исправлением." }, weight: { '1': 2, '3': 1 } },
      { text: { en: "I am secretly angry and looking for flaws in the critic.", ru: "Я втайне злюсь и ищу недостатки у того, кто меня критиковал." }, weight: { '6': 2, '8': 1 } },
      { text: { en: "I have forgotten about it and am focused on something positive.", ru: "Я уже забыл об этом и сосредоточен на чем-то позитивном." }, weight: { '7': 2, '9': 1 } }
    ]
  },
  {
    id: 'soc_2',
    phase: 3,
    type: 'ipsative',
    text: {
      en: "In a group discussion, if your idea is rejected...",
      ru: "В групповой дискуссии, если вашу идею отвергли..."
    },
    options: [
      { text: { en: "I feel a sting of rejection and stop participating.", ru: "Я чувствую укол отвержения и перестаю участвовать." }, weight: { '4': 2, '9': 1 } },
      { text: { en: "I immediately try to come up with a better, more 'winning' idea.", ru: "Я сразу пытаюсь придумать лучшую, более «выигрышную» идею." }, weight: { '3': 2, '7': 1 } },
      { text: { en: "I double down and try to prove why I was right.", ru: "Я настаиваю на своем и пытаюсь доказать, почему я был прав." }, weight: { '8': 2, '1': 1 } },
      { text: { en: "I look for a compromise that everyone can agree on.", ru: "Я ищу компромисс, с которым все согласятся." }, weight: { '9': 2, '2': 1, '6': 1 } }
    ]
  },

  // Projective opinions (2 questions)
  {
    id: 'proj_1',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "What do you think about people who always follow the rules?",
      ru: "Что вы думаете о людях, которые всегда следуют правилам?"
    },
    options: [
      { text: { en: "They are admirable and provide the stability the world needs.", ru: "Они вызывают восхищение и обеспечивают стабильность, нужную миру." }, weight: { '1': 2, '6': 1 } },
      { text: { en: "They are boring and lack original thinking.", ru: "Они скучные и им не хватает оригинального мышления." }, weight: { '7': 2, '4': 1 } },
      { text: { en: "They are weak and afraid to take risks.", ru: "Они слабые и боятся рисковать." }, weight: { '8': 2, 'SX': 1 } },
      { text: { en: "They are safe and predictable, which is comforting.", ru: "Они безопасные и предсказуемые, что успокаивает." }, weight: { '6': 1, '9': 1, 'SP': 1 } }
    ]
  },
  {
    id: 'proj_2',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "What do you think about people who are always the center of attention?",
      ru: "Что вы думаете о людях, которые всегда находятся в центре внимания?"
    },
    options: [
      { text: { en: "They are inspiring and have a natural charisma.", ru: "Они вдохновляют и обладают природной харизмой." }, weight: { '2': 2, '3': 1, '7': 1 } },
      { text: { en: "They are superficial and desperate for validation.", ru: "Они поверхностны и отчаянно нуждаются в подтверждении своей значимости." }, weight: { '4': 2, '5': 1 } },
      { text: { en: "They are exhausting and take up too much space.", ru: "Они утомляют и занимают слишком много пространства." }, weight: { '5': 2, '9': 1 } },
      { text: { en: "They are probably hiding a lot of inner pain.", ru: "Они, вероятно, скрывают много внутренней боли." }, weight: { '4': 1, '6': 1 } }
    ]
  },

  // Money (1 question)
  {
    id: 'money_1',
    phase: 2,
    type: 'ipsative',
    text: {
      en: "How do you spend money when no one is watching?",
      ru: "Как вы тратите деньги, когда никто не видит?"
    },
    options: [
      { text: { en: "I save it for a rainy day or invest in security.", ru: "Я откладываю на черный день или инвестирую в безопасность." }, weight: { '6': 1, 'SP': 2 }, likelihoods: { 'SP': 1.5 } },
      { text: { en: "I spend it on intense experiences or passions.", ru: "Я трачу их на интенсивные впечатления или страсти." }, weight: { '7': 1, 'SX': 2 }, likelihoods: { 'SX': 1.5 } },
      { text: { en: "I spend it on things that enhance my status or image.", ru: "Я трачу их на вещи, которые повышают мой статус или имидж." }, weight: { '3': 1, 'SO': 2 }, likelihoods: { 'SO': 1.5 } },
      { text: { en: "I spend it on gifts or helping others.", ru: "Я трачу их на подарки или помощь другим." }, weight: { '2': 1, 'SO': 1 } }
    ]
  }
];
