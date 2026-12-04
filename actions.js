(() => {
  "use strict";

  const QUESTION_DURATION_MS = 15000;
  const TIMER_TICK_MS = 80;
  const TOTAL_QUESTIONS = 12;
  const SOUND_STORAGE_KEY = "bolivarArenaSoundEnabled";
  const LANG_STORAGE_KEY = "bolivarArenaUiLang";

  const UI_STRINGS = {
    es: {
      pageTitle: "Bolívar Bilingual Arena | Agilidad Bilingüe",
      metaDesc:
        "Bolívar Bilingual Arena — Juego rápido de agilidad bilingüe Inglés ↔ Español para estudiantes de High School.",
      brandTag: "Desafío High School",
      uiLangLabel: "Idioma",
      langSwitchAria: "Selector de idioma de la interfaz",
      rulesAria: "Reglas del juego",
      optionsAria: "Opciones de respuesta",
      heroBadge: "Edición High School • 12 Desafíos",
      heroSubtitle:
        "Entrena tu agilidad bilingüe con expresiones idiomáticas y vocabulario académico avanzado bajo presión de reloj.",
      chooseMode: "Selecciona tu modo de juego",
      modeEnEsTitle: "Inglés a Español",
      modeEnEsDesc: "Lee el término o idiom en inglés y elige su equivalente en español.",
      modeEsEnTitle: "Español a Inglés",
      modeEsEnDesc: "Lee el concepto en español y encuentra el término exacto en inglés.",
      ruleQuestions: "6 Idioms + 6 Académicas",
      ruleTimerVal: "15 seg",
      ruleTimer: "Por pregunta",
      timerUnit: " seg",
      ruleStreak: "Bono por racha",
      startBtn: "Iniciar Arena",
      progressLabel: "Progreso",
      streakLabel: "Racha",
      scoreLabel: "Puntaje",
      timerLabel: "Tiempo",
      promptHint: "Selecciona el significado equivalente:",
      keyboardHint: "Atajo: teclas 1–4 para responder • Enter para continuar",
      switchExplainLang: "Ver explicación en EN",
      nextBtn: "Siguiente pregunta",
      viewResultsBtn: "Ver resultados",
      resultTitle: "¡Desafío completado!",
      metricCorrect: "Aciertos",
      metricScore: "Puntaje Arena",
      metricScoreSub: "Incluye tiempo y racha",
      metricBestStreak: "Mejor Racha",
      metricStreakSub: "Respuestas seguidas",
      metricAvgTime: "Tiempo Promedio",
      metricAvgSub: "Por pregunta",
      breakdownTitle: "Desempeño por categoría",
      catIdiom: "Idiom",
      catAcademic: "Vocabulario Académico",
      catIdiomPlural: "Expresiones Idiomáticas (Idioms)",
      catAcademicPlural: "Vocabulario Académico",
      playAgainBtn: "Jugar de nuevo",
      changeModeBtn: "Cambiar modo",
      correctTitle: "¡Correcto!",
      wrongTitle: "Respuesta incorrecta",
      timeoutTitle: "¡Tiempo agotado!",
      pointsEarned: "+{pts} pts",
      pointsZero: "0 pts • Racha reiniciada",
      exampleLabel: "Uso bilingüe:",
      rankMaster: "Gran Maestro Bilingüe",
      rankScholar: "Estudiante de Honor",
      rankChallenger: "Retador en Ascenso",
      resultSubMaster:
        "Dominas tanto las expresiones idiomáticas como el registro académico en ambos idiomas.",
      resultSubScholar:
        "Muy sólido desempeño bilingüe. Afina los matices de velocidad para alcanzar la cima.",
      resultSubChallenger:
        "Buen punto de partida. Repasa las explicaciones y vuelve a la Arena para superar tu marca.",
      soundOnLabel: "Sonido",
      soundOffLabel: "Silencio",
      soundMuteAria: "Silenciar efectos de sonido",
      soundUnmuteAria: "Activar efectos de sonido"
    },
    en: {
      pageTitle: "Bolívar Bilingual Arena | Bilingual Agility",
      metaDesc:
        "Bolívar Bilingual Arena — Fast-paced English ↔ Spanish bilingual agility game for High School students.",
      brandTag: "High School Challenge",
      uiLangLabel: "Lang",
      langSwitchAria: "Interface language selector",
      rulesAria: "Game rules",
      optionsAria: "Answer options",
      heroBadge: "High School Edition • 12 Challenges",
      heroSubtitle:
        "Sharpen your bilingual agility with idiomatic expressions and advanced academic vocabulary against the clock.",
      chooseMode: "Select your game mode",
      modeEnEsTitle: "English to Spanish",
      modeEnEsDesc: "Read the English term or idiom and pick its Spanish equivalent.",
      modeEsEnTitle: "Spanish to English",
      modeEsEnDesc: "Read the Spanish concept and find the exact English term.",
      ruleQuestions: "6 Idioms + 6 Academic",
      ruleTimerVal: "15s",
      ruleTimer: "Per question",
      timerUnit: "s",
      ruleStreak: "Streak bonus",
      startBtn: "Start Arena",
      progressLabel: "Progress",
      streakLabel: "Streak",
      scoreLabel: "Score",
      timerLabel: "Timer",
      promptHint: "Choose the equivalent meaning:",
      keyboardHint: "Shortcut: keys 1–4 to answer • Enter to continue",
      switchExplainLang: "Ver explicación en ES",
      nextBtn: "Next Question",
      viewResultsBtn: "View Results",
      resultTitle: "Challenge Complete!",
      metricCorrect: "Correct",
      metricScore: "Arena Score",
      metricScoreSub: "Includes speed & streak",
      metricBestStreak: "Best Streak",
      metricStreakSub: "Consecutive answers",
      metricAvgTime: "Average Time",
      metricAvgSub: "Per question",
      breakdownTitle: "Performance by category",
      catIdiom: "Idiom",
      catAcademic: "Academic Vocab",
      catIdiomPlural: "Idiomatic Expressions (Idioms)",
      catAcademicPlural: "Academic Vocabulary",
      playAgainBtn: "Play Again",
      changeModeBtn: "Change Mode",
      correctTitle: "Correct!",
      wrongTitle: "Incorrect Answer",
      timeoutTitle: "Time's Up!",
      pointsEarned: "+{pts} pts",
      pointsZero: "0 pts • Streak reset",
      exampleLabel: "Bilingual example:",
      rankMaster: "Bilingual Grandmaster",
      rankScholar: "Honor Scholar",
      rankChallenger: "Rising Challenger",
      resultSubMaster:
        "You command both idiomatic expressions and advanced academic register across both languages.",
      resultSubScholar:
        "Strong bilingual command. Keep sharpening your reaction speed to claim the top rank.",
      resultSubChallenger:
        "Solid effort. Review the explanations and jump back into the Arena to beat your record.",
      soundOnLabel: "Sound",
      soundOffLabel: "Muted",
      soundMuteAria: "Mute sound effects",
      soundUnmuteAria: "Unmute sound effects"
    }
  };

  /**
   * 12 curated High School questions: 6 Idioms + 6 Advanced Academic Vocabulary.
   * Each item supports bidirectional play (EN -> ES and ES -> EN) and bilingual explanations.
   */
  const QUESTION_BANK = [
    {
      id: "idiom-1",
      category: "idiom",
      enToEs: {
        prompt: "Hit the books",
        answer: "Ponerse a estudiar con intensidad",
        distractors: [
          "Dejar los estudios por un tiempo",
          "Copiar apuntes a última hora",
          "Ordenar la biblioteca escolar"
        ],
        context: "Finals start on Monday, so I need to hit the books all weekend."
      },
      esToEn: {
        prompt: "Ponerse a estudiar con intensidad",
        answer: "Hit the books",
        distractors: ["Drop the ball", "Skip the line", "Cut corners"],
        context: "Los exámenes finales empiezan el lunes; toca ponerse a estudiar con intensidad."
      },
      explanation: {
        es: "«Hit the books» es un modismo muy común entre estudiantes que significa dedicar tiempo y concentración seria a estudiar.",
        en: "\"Hit the books\" is a common student idiom meaning to start studying seriously and with focus."
      },
      examplePair: {
        en: "I can't go out tonight; I have to hit the books for biology.",
        es: "No puedo salir esta noche; tengo que ponerme a estudiar duro para biología."
      }
    },
    {
      id: "idiom-2",
      category: "idiom",
      enToEs: {
        prompt: "Bite the bullet",
        answer: "Afrontar una situación difícil con valentía",
        distractors: [
          "Evitar un conflicto a toda costa",
          "Tomar una decisión sin pensar",
          "Arrepentirse después de actuar"
        ],
        context: "She decided to bite the bullet and present her essay first."
      },
      esToEn: {
        prompt: "Afrontar una situación difícil con valentía",
        answer: "Bite the bullet",
        distractors: ["Beat around the bush", "Call it a day", "Miss the boat"],
        context: "Decidió afrontar la situación difícil con valentía y exponer su ensayo primero."
      },
      explanation: {
        es: "«Bite the bullet» significa aceptar algo inevitable o incómodo y enfrentarlo con determinación sin seguir postergándolo.",
        en: "\"Bite the bullet\" means accepting an unpleasant or difficult situation and facing it bravely instead of delaying it."
      },
      examplePair: {
        en: "We need to bite the bullet and redo the science experiment.",
        es: "Tenemos que armarnos de valor y rehacer el experimento de ciencias."
      }
    },
    {
      id: "idiom-3",
      category: "idiom",
      enToEs: {
        prompt: "Think outside the box",
        answer: "Pensar de forma creativa y poco convencional",
        distractors: [
          "Seguir las instrucciones al pie de la letra",
          "Distraerse durante una clase",
          "Memorizar datos sin analizarlos"
        ],
        context: "Our robotics team had to think outside the box to solve the weight limit."
      },
      esToEn: {
        prompt: "Pensar de forma creativa y poco convencional",
        answer: "Think outside the box",
        distractors: ["Follow suit", "Go by the book", "Play it safe"],
        context: "Nuestro equipo de robótica tuvo que pensar de forma creativa para resolver el problema."
      },
      explanation: {
        es: "«Think outside the box» describe la capacidad de buscar soluciones originales más allá de los métodos tradicionales.",
        en: "\"Think outside the box\" means approaching a problem with original, unconventional ideas rather than standard routines."
      },
      examplePair: {
        en: "Great essays require you to think outside the box.",
        es: "Los grandes ensayos requieren que pienses de manera original."
      }
    },
    {
      id: "idiom-4",
      category: "idiom",
      enToEs: {
        prompt: "Burn the midnight oil",
        answer: "Trasnochar trabajando o estudiando",
        distractors: [
          "Desperdiciar energía sin resultados",
          "Despertarse demasiado tarde",
          "Terminar una tarea antes de tiempo"
        ],
        context: "He burned the midnight oil to finish his history research paper."
      },
      esToEn: {
        prompt: "Trasnochar trabajando o estudiando",
        answer: "Burn the midnight oil",
        distractors: ["Sleep on it", "Throw in the towel", "Keep a low profile"],
        context: "Tuvo que trasnochar estudiando para terminar su trabajo de historia."
      },
      explanation: {
        es: "«Burn the midnight oil» alude a las antiguas lámparas de aceite y significa trabajar o estudiar hasta altas horas de la noche.",
        en: "\"Burn the midnight oil\" originates from old oil lamps and means working or studying late into the night."
      },
      examplePair: {
        en: "Don't burn the midnight oil every day; manage your schedule early.",
        es: "No trasnoches estudiando todos los días; organiza tu horario con tiempo."
      }
    },
    {
      id: "idiom-5",
      category: "idiom",
      enToEs: {
        prompt: "On the same page",
        answer: "Estar de acuerdo o tener el mismo entendimiento",
        distractors: [
          "Competir por la mejor calificación",
          "Leer exactamente el mismo libro",
          "Cambiar de opinión constantemente"
        ],
        context: "Let's review the rubric so everyone is on the same page."
      },
      esToEn: {
        prompt: "Estar de acuerdo o tener el mismo entendimiento",
        answer: "On the same page",
        distractors: ["Out of the blue", "Up in the air", "Under the weather"],
        context: "Revisemos la rúbrica para que todos tengamos el mismo entendimiento."
      },
      explanation: {
        es: "«On the same page» se usa en trabajo en equipo para indicar que todos comparten la misma idea, objetivo o criterio.",
        en: "\"On the same page\" is used in teamwork when everyone shares the same understanding or agreement."
      },
      examplePair: {
        en: "Before coding the project, let's make sure our team is on the same page.",
        es: "Antes de programar el proyecto, asegurémonos de que todo el equipo esté alineado."
      }
    },
    {
      id: "idiom-6",
      category: "idiom",
      enToEs: {
        prompt: "Break the ice",
        answer: "Romper la tensión inicial en una conversación",
        distractors: [
          "Interrumpir una exposición importante",
          "Generar una discusión acalorada",
          "Suspender una actividad grupal"
        ],
        context: "The teacher used a quick bilingual game to break the ice on day one."
      },
      esToEn: {
        prompt: "Romper la tensión inicial en una conversación",
        answer: "Break the ice",
        distractors: ["Spill the beans", "Pull someone's leg", "Bite your tongue"],
        context: "La profesora usó un juego rápido para romper la tensión inicial del primer día."
      },
      explanation: {
        es: "«Break the ice» significa hacer o decir algo que relaje un ambiente incómodo o formal entre personas que apenas se conocen.",
        en: "\"Break the ice\" means saying or doing something to ease awkwardness and start conversation in a new group."
      },
      examplePair: {
        en: "A friendly question helps break the ice during oral exams.",
        es: "Una pregunta amable ayuda a romper el hielo en los exámenes orales."
      }
    },
    {
      id: "academic-1",
      category: "academic",
      enToEs: {
        prompt: "Ubiquitous",
        answer: "Ubicuo / Presente en todas partes",
        distractors: [
          "Escaso o difícil de encontrar",
          "Anticuado y obsoleto",
          "Estrictamente confidencial"
        ],
        context: "Smartphones have become ubiquitous in modern classrooms."
      },
      esToEn: {
        prompt: "Ubicuo / Presente en todas partes",
        answer: "Ubiquitous",
        distractors: ["Obsolete", "Elusive", "Clandestine"],
        context: "Los teléfonos inteligentes se han vuelto ubicuos en las aulas modernas."
      },
      explanation: {
        es: "«Ubiquitous» (ubicuo) es un adjetivo académico formal que describe algo que parece existir en todos los lugares al mismo tiempo.",
        en: "\"Ubiquitous\" is a formal academic adjective describing something that seems to be present everywhere at once."
      },
      examplePair: {
        en: "Digital tools are now ubiquitous across high school curricula.",
        es: "Las herramientas digitales ahora están presentes en todas partes del currículo escolar."
      }
    },
    {
      id: "academic-2",
      category: "academic",
      enToEs: {
        prompt: "Mitigate",
        answer: "Mitigar / Reducir la gravedad de algo",
        distractors: [
          "Agravar un problema existente",
          "Ignorar una evidencia científica",
          "Replicar un resultado exacto"
        ],
        context: "Reforestation projects help mitigate the effects of urban heat."
      },
      esToEn: {
        prompt: "Mitigar / Reducir la gravedad de algo",
        answer: "Mitigate",
        distractors: ["Exacerbate", "Disregard", "Fabricate"],
        context: "Los proyectos de reforestación ayudan a mitigar el impacto del calor urbano."
      },
      explanation: {
        es: "«Mitigate» significa hacer que algo dañino, doloroso o riesgoso sea menos severo o intenso (su opuesto frecuente es «exacerbate»).",
        en: "\"Mitigate\" means making something harmful, severe, or painful less intense (often contrasted with \"exacerbate\")."
      },
      examplePair: {
        en: "Early preparation can mitigate exam anxiety.",
        es: "Prepararse con anticipación puede mitigar la ansiedad ante los exámenes."
      }
    },
    {
      id: "academic-3",
      category: "academic",
      enToEs: {
        prompt: "Pragmatic",
        answer: "Pragmático / Enfocado en soluciones prácticas",
        distractors: [
          "Basado únicamente en teorías abstractas",
          "Impulsivo y poco reflexivo",
          "Renuente a cualquier cambio"
        ],
        context: "The council chose a pragmatic approach to reduce cafeteria waste."
      },
      esToEn: {
        prompt: "Pragmático / Enfocado en soluciones prácticas",
        answer: "Pragmatic",
        distractors: ["Dogmatic", "Hypothetical", "Erratic"],
        context: "El consejo eligió un enfoque pragmático basado en resultados reales."
      },
      explanation: {
        es: "«Pragmatic» describe una actitud realista y práctica que prioriza lo que funciona en la realidad por encima de lo meramente ideal.",
        en: "\"Pragmatic\" describes a realistic, practical mindset focused on what works in practice rather than pure theory."
      },
      examplePair: {
        en: "We need a pragmatic plan that fits our budget.",
        es: "Necesitamos un plan práctico que se ajuste a nuestro presupuesto."
      }
    },
    {
      id: "academic-4",
      category: "academic",
      enToEs: {
        prompt: "Ambiguous",
        answer: "Ambiguo / Susceptible a varias interpretaciones",
        distractors: [
          "Completamente claro y unívoco",
          "Respaldado por datos estadísticos",
          "Extenso pero irrelevante"
        ],
        context: "The prompt was ambiguous, so students interpreted the thesis differently."
      },
      esToEn: {
        prompt: "Ambiguo / Susceptible a varias interpretaciones",
        answer: "Ambiguous",
        distractors: ["Explicit", "Unanimous", "Concise"],
        context: "La consigna era ambigua y dio lugar a múltiples interpretaciones."
      },
      explanation: {
        es: "«Ambiguous» indica falta de claridad o precisión cuando una frase o dato puede entenderse de más de una manera.",
        en: "\"Ambiguous\" means open to more than one interpretation because the meaning is unclear or imprecise."
      },
      examplePair: {
        en: "Avoid ambiguous wording in scientific hypotheses.",
        es: "Evita redacciones ambiguas en las hipótesis científicas."
      }
    },
    {
      id: "academic-5",
      category: "academic",
      enToEs: {
        prompt: "Corroborate",
        answer: "Corroborar / Confirmar con evidencia adicional",
        distractors: [
          "Refutar un argumento sin pruebas",
          "Ocultar fuentes bibliográficas",
          "Resumir un texto extenso"
        ],
        context: "Two independent lab tests corroborated the researcher's hypothesis."
      },
      esToEn: {
        prompt: "Corroborar / Confirmar con evidencia adicional",
        answer: "Corroborate",
        distractors: ["Contradict", "Omit", "Speculate"],
        context: "Dos pruebas independientes lograron corroborar la hipótesis inicial."
      },
      explanation: {
        es: "«Corroborate» es clave en ensayos e investigación: significa respaldar o confirmar una afirmación con nueva evidencia o fuentes.",
        en: "\"Corroborate\" is essential in academic writing: it means confirming or supporting a claim with additional evidence."
      },
      examplePair: {
        en: "Primary sources corroborate the historian's timeline.",
        es: "Las fuentes primarias corroboran la cronología del historiador."
      }
    },
    {
      id: "academic-6",
      category: "academic",
      enToEs: {
        prompt: "Resilient",
        answer: "Resiliente / Capaz de recuperarse ante la adversidad",
        distractors: [
          "Frágil frente a cualquier obstáculo",
          "Indiferente ante las metas grupales",
          "Dependiente de ayuda constante"
        ],
        context: "Coastal ecosystems must remain resilient after severe storms."
      },
      esToEn: {
        prompt: "Resiliente / Capaz de recuperarse ante la adversidad",
        answer: "Resilient",
        distractors: ["Vulnerable", "Apathetic", "Complacent"],
        context: "Los ecosistemas costeros deben ser resilientes tras tormentas severas."
      },
      explanation: {
        es: "«Resilient» se usa tanto en psicología como en ciencias: describe la capacidad de adaptarse, resistir y recuperarse tras dificultades.",
        en: "\"Resilient\" is used across science and humanities to describe the ability to recover quickly and adapt after hardship."
      },
      examplePair: {
        en: "Resilient learners treat mistakes as feedback.",
        es: "Los estudiantes resilientes ven los errores como retroalimentación."
      }
    }
  ];

  const OPTION_KEYS = ["1", "2", "3", "4"];

  const gameState = {
    uiLang: "es",
    soundEnabled: true,
    audioCtx: null,
    mode: "en-to-es",
    deck: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    totalTimeSpent: 0,
    categoryCorrect: { idiom: 0, academic: 0 },
    roundLocked: false,
    questionStartTime: 0,
    lastRemainingMs: QUESTION_DURATION_MS,
    lastAvgTime: "0.0",
    timerId: null,
    currentOptions: [],
    currentCorrectIndex: 0,
    lastOutcome: null
  };

  const dom = {
    startScreen: document.getElementById("start-screen"),
    gameScreen: document.getElementById("game-screen"),
    resultScreen: document.getElementById("result-screen"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    soundToggleLabel: document.getElementById("sound-toggle-label"),
    modeCards: Array.from(document.querySelectorAll(".mode-card")),
    startBtn: document.getElementById("start-btn"),
    questionCounter: document.getElementById("question-counter"),
    progressFill: document.getElementById("progress-fill"),
    streakPill: document.getElementById("streak-pill"),
    streakValue: document.getElementById("streak-value"),
    scoreValue: document.getElementById("score-value"),
    timerBox: document.getElementById("timer-box"),
    timerValue: document.getElementById("timer-value"),
    timerBarFill: document.getElementById("timer-bar-fill"),
    categoryBadge: document.getElementById("category-badge"),
    directionBadge: document.getElementById("direction-badge"),
    questionTerm: document.getElementById("question-term"),
    questionContext: document.getElementById("question-context"),
    optionsGrid: document.getElementById("options-grid"),
    feedbackPanel: document.getElementById("feedback-panel"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackPoints: document.getElementById("feedback-points"),
    feedbackLangBtn: document.getElementById("feedback-lang-btn"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    feedbackExample: document.getElementById("feedback-example"),
    nextBtn: document.getElementById("next-btn"),
    nextBtnLabel: document.getElementById("next-btn-label"),
    resultRankBadge: document.getElementById("result-rank-badge"),
    resultSubtitle: document.getElementById("result-subtitle"),
    finalCorrect: document.getElementById("final-correct"),
    finalAccuracy: document.getElementById("final-accuracy"),
    finalScore: document.getElementById("final-score"),
    finalBestStreak: document.getElementById("final-best-streak"),
    finalAvgTime: document.getElementById("final-avg-time"),
    breakdownIdioms: document.getElementById("breakdown-idioms"),
    breakdownAcademic: document.getElementById("breakdown-academic"),
    restartBtn: document.getElementById("restart-btn"),
    changeModeBtn: document.getElementById("change-mode-btn")
  };

  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!gameState.audioCtx) {
      gameState.audioCtx = new AudioCtx();
    }
    if (gameState.audioCtx.state === "suspended") {
      gameState.audioCtx.resume().catch(() => {});
    }
    return gameState.audioCtx;
  }

  function scheduleTone(ctx, {
    frequency,
    endFrequency = null,
    startTime,
    duration,
    type = "sine",
    volume = 0.14,
    filterCutoff = null
  }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    if (endFrequency !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + Math.min(0.015, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    if (filterCutoff !== null) {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterCutoff, startTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playSoundEffect(effect) {
    if (!gameState.soundEnabled) {
      return;
    }
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    const now = ctx.currentTime;

    if (effect === "correct") {
      const notes = gameState.streak >= 3 ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        scheduleTone(ctx, {
          frequency: freq,
          startTime: now + idx * 0.065,
          duration: 0.16,
          type: "triangle",
          volume: 0.14
        });
      });
      return;
    }

    if (effect === "wrong") {
      scheduleTone(ctx, {
        frequency: 210,
        endFrequency: 155,
        startTime: now,
        duration: 0.15,
        type: "sawtooth",
        volume: 0.11,
        filterCutoff: 650
      });
      scheduleTone(ctx, {
        frequency: 165,
        endFrequency: 120,
        startTime: now + 0.11,
        duration: 0.2,
        type: "sawtooth",
        volume: 0.1,
        filterCutoff: 580
      });
      return;
    }

    if (effect === "timeout") {
      [440, 349.23, 293.66].forEach((freq, idx) => {
        scheduleTone(ctx, {
          frequency: freq,
          startTime: now + idx * 0.12,
          duration: 0.11,
          type: "square",
          volume: 0.075,
          filterCutoff: 1100
        });
      });
      return;
    }

    if (effect === "victory") {
      const fanfare = [
        { freq: 523.25, delay: 0, dur: 0.16 },
        { freq: 659.25, delay: 0.1, dur: 0.16 },
        { freq: 783.99, delay: 0.2, dur: 0.16 },
        { freq: 1046.5, delay: 0.31, dur: 0.42 }
      ];
      fanfare.forEach(({ freq, delay, dur }) => {
        scheduleTone(ctx, {
          frequency: freq,
          startTime: now + delay,
          duration: dur,
          type: "triangle",
          volume: 0.16
        });
      });
      scheduleTone(ctx, {
        frequency: 523.25,
        startTime: now + 0.31,
        duration: 0.42,
        type: "sine",
        volume: 0.1
      });
      return;
    }

    if (effect === "toggle") {
      scheduleTone(ctx, {
        frequency: 783.99,
        startTime: now,
        duration: 0.07,
        type: "sine",
        volume: 0.09
      });
    }
  }

  function loadSoundPreference() {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved !== null) {
        gameState.soundEnabled = saved === "true";
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveSoundPreference() {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(gameState.soundEnabled));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function updateSoundButtonUI() {
    if (!dom.soundToggleBtn) {
      return;
    }
    const isOn = gameState.soundEnabled;
    dom.soundToggleBtn.classList.toggle("is-on", isOn);
    dom.soundToggleBtn.classList.toggle("is-muted", !isOn);
    dom.soundToggleBtn.setAttribute("aria-pressed", String(isOn));

    const ariaText = isOn ? t("soundMuteAria") : t("soundUnmuteAria");
    dom.soundToggleBtn.setAttribute("aria-label", ariaText);
    dom.soundToggleBtn.setAttribute("title", ariaText);

    if (dom.soundToggleLabel) {
      dom.soundToggleLabel.textContent = isOn ? t("soundOnLabel") : t("soundOffLabel");
    }
  }

  function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    saveSoundPreference();
    updateSoundButtonUI();
    if (gameState.soundEnabled) {
      playSoundEffect("toggle");
    }
  }

  function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function t(key) {
    return UI_STRINGS[gameState.uiLang][key] || key;
  }

  function setActiveView(targetView) {
    [dom.startScreen, dom.gameScreen, dom.resultScreen].forEach((view) => {
      const isTarget = view === targetView;
      view.hidden = !isTarget;
      view.classList.toggle("is-active", isTarget);
    });
  }

  function loadLanguagePreference() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "es" || saved === "en") {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return "es";
  }

  function saveLanguagePreference(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function applyLanguage(lang) {
    if (!UI_STRINGS[lang]) {
      return;
    }
    gameState.uiLang = lang;
    saveLanguagePreference(lang);
    document.documentElement.lang = lang;
    document.title = t("pageTitle");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t("metaDesc"));
    }

    dom.langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (UI_STRINGS[lang][key]) {
        el.textContent = UI_STRINGS[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (UI_STRINGS[lang][key]) {
        el.setAttribute("aria-label", UI_STRINGS[lang][key]);
      }
    });

    if (!dom.gameScreen.hidden && gameState.deck.length > 0) {
      const currentItem = gameState.deck[gameState.currentIndex];
      dom.categoryBadge.textContent =
        currentItem.category === "idiom" ? t("catIdiom") : t("catAcademic");
      updateTimerDisplay(gameState.lastRemainingMs);

      if (gameState.roundLocked && gameState.lastOutcome) {
        renderFeedbackContent(gameState.lastOutcome);
      }
    }

    if (!dom.resultScreen.hidden) {
      dom.finalAvgTime.textContent = `${gameState.lastAvgTime}${t("timerUnit")}`;
      renderResultRankAndSubtitle();
    }

    updateSoundButtonUI();
  }

  function selectMode(mode) {
    gameState.mode = mode;
    dom.modeCards.forEach((card) => {
      const selected = card.dataset.mode === mode;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-checked", String(selected));
    });
  }

  function stopTimer() {
    if (gameState.timerId !== null) {
      clearInterval(gameState.timerId);
      gameState.timerId = null;
    }
  }

  function updateTimerDisplay(remainingMs) {
    gameState.lastRemainingMs = remainingMs;
    const secondsLeft = Math.ceil(remainingMs / 1000);
    const pct = (remainingMs / QUESTION_DURATION_MS) * 100;

    dom.timerValue.textContent = `${secondsLeft}${t("timerUnit")}`;
    dom.timerBarFill.style.width = `${pct}%`;

    dom.timerBox.classList.toggle("is-warning", remainingMs <= 5000 && remainingMs > 3000);
    dom.timerBox.classList.toggle("is-danger", remainingMs <= 3000);
  }

  function startTimer() {
    stopTimer();
    gameState.questionStartTime = Date.now();
    updateTimerDisplay(QUESTION_DURATION_MS);

    gameState.timerId = setInterval(() => {
      const elapsed = Date.now() - gameState.questionStartTime;
      const remaining = Math.max(0, QUESTION_DURATION_MS - elapsed);
      updateTimerDisplay(remaining);

      if (remaining <= 0) {
        stopTimer();
        handleAnswer(null, true);
      }
    }, TIMER_TICK_MS);
  }

  function updateHudStats() {
    dom.streakValue.textContent = String(gameState.streak);
    dom.streakPill.classList.toggle("is-hot", gameState.streak >= 3);
    dom.scoreValue.textContent = String(gameState.score);
  }

  function renderQuestion() {
    const item = gameState.deck[gameState.currentIndex];
    const variant = gameState.mode === "en-to-es" ? item.enToEs : item.esToEn;
    const questionNum = gameState.currentIndex + 1;

    gameState.roundLocked = false;
    gameState.lastOutcome = null;
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove("is-correct", "is-wrong");

    dom.questionCounter.textContent = `${questionNum} / ${TOTAL_QUESTIONS}`;
    dom.progressFill.style.width = `${(questionNum / TOTAL_QUESTIONS) * 100}%`;

    dom.categoryBadge.textContent =
      item.category === "idiom" ? t("catIdiom") : t("catAcademic");
    dom.directionBadge.textContent = gameState.mode === "en-to-es" ? "EN → ES" : "ES → EN";

    dom.questionTerm.textContent = variant.prompt;
    dom.questionContext.textContent = `“${variant.context}”`;

    const mixedOptions = shuffleArray([variant.answer, ...variant.distractors]);
    gameState.currentOptions = mixedOptions;
    gameState.currentCorrectIndex = mixedOptions.indexOf(variant.answer);

    dom.optionsGrid.innerHTML = "";
    mixedOptions.forEach((optionText, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(index);

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = OPTION_KEYS[index];

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optionText;

      btn.append(keySpan, textSpan);
      btn.addEventListener("click", () => handleAnswer(index, false));
      dom.optionsGrid.appendChild(btn);
    });

    startTimer();
  }

  function renderFeedbackContent(outcome) {
    const { isCorrect, isTimeout, earnedPoints, item } = outcome;
    const isLast = gameState.currentIndex === TOTAL_QUESTIONS - 1;

    dom.feedbackPanel.classList.remove("is-correct", "is-wrong");
    dom.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-wrong");

    dom.feedbackIcon.textContent = isCorrect ? "✓" : "✕";

    if (isCorrect) {
      dom.feedbackTitle.textContent = t("correctTitle");
      dom.feedbackPoints.textContent = t("pointsEarned").replace("{pts}", String(earnedPoints));
    } else {
      dom.feedbackTitle.textContent = isTimeout ? t("timeoutTitle") : t("wrongTitle");
      dom.feedbackPoints.textContent = t("pointsZero");
    }

    dom.feedbackExplanation.textContent = item.explanation[gameState.uiLang];
    dom.feedbackExample.textContent = `${t("exampleLabel")} “${item.examplePair.en}” — “${item.examplePair.es}”`;
    dom.nextBtnLabel.textContent = isLast ? t("viewResultsBtn") : t("nextBtn");
  }

  function handleAnswer(selectedIndex, isTimeout) {
    if (gameState.roundLocked) {
      return;
    }
    gameState.roundLocked = true;
    stopTimer();

    const elapsedSec = isTimeout
      ? QUESTION_DURATION_MS / 1000
      : Math.min(QUESTION_DURATION_MS / 1000, (Date.now() - gameState.questionStartTime) / 1000);
    const remainingSec = Math.max(0, QUESTION_DURATION_MS / 1000 - elapsedSec);
    gameState.totalTimeSpent += elapsedSec;

    const item = gameState.deck[gameState.currentIndex];
    const isCorrect = !isTimeout && selectedIndex === gameState.currentCorrectIndex;

    let earnedPoints = 0;
    if (isCorrect) {
      gameState.correctCount += 1;
      gameState.categoryCorrect[item.category] += 1;
      gameState.streak += 1;
      gameState.bestStreak = Math.max(gameState.bestStreak, gameState.streak);
      const streakBonus = gameState.streak >= 2 ? (gameState.streak - 1) * 15 : 0;
      earnedPoints = 100 + Math.round(remainingSec * 5) + streakBonus;
      gameState.score += earnedPoints;
    } else {
      gameState.streak = 0;
    }

    updateHudStats();

    const optionButtons = Array.from(dom.optionsGrid.querySelectorAll(".option-btn"));
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === gameState.currentCorrectIndex) {
        btn.classList.add("is-correct");
      } else if (!isTimeout && idx === selectedIndex) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    gameState.lastOutcome = { isCorrect, isTimeout, earnedPoints, item };
    renderFeedbackContent(gameState.lastOutcome);
    dom.feedbackPanel.hidden = false;

    if (isCorrect) {
      playSoundEffect("correct");
    } else if (isTimeout) {
      playSoundEffect("timeout");
    } else {
      playSoundEffect("wrong");
    }
  }

  function renderResultRankAndSubtitle() {
    const accuracy = Math.round((gameState.correctCount / TOTAL_QUESTIONS) * 100);
    if (accuracy >= 85) {
      dom.resultRankBadge.textContent = t("rankMaster");
      dom.resultSubtitle.textContent = t("resultSubMaster");
    } else if (accuracy >= 60) {
      dom.resultRankBadge.textContent = t("rankScholar");
      dom.resultSubtitle.textContent = t("resultSubScholar");
    } else {
      dom.resultRankBadge.textContent = t("rankChallenger");
      dom.resultSubtitle.textContent = t("resultSubChallenger");
    }
  }

  function showResults() {
    stopTimer();
    const accuracy = Math.round((gameState.correctCount / TOTAL_QUESTIONS) * 100);
    const avgTime = (gameState.totalTimeSpent / TOTAL_QUESTIONS).toFixed(1);
    gameState.lastAvgTime = avgTime;

    dom.finalCorrect.textContent = `${gameState.correctCount} / ${TOTAL_QUESTIONS}`;
    dom.finalAccuracy.textContent = `${accuracy}%`;
    dom.finalScore.textContent = String(gameState.score);
    dom.finalBestStreak.textContent = String(gameState.bestStreak);
    dom.finalAvgTime.textContent = `${avgTime}${t("timerUnit")}`;
    dom.breakdownIdioms.textContent = `${gameState.categoryCorrect.idiom} / 6`;
    dom.breakdownAcademic.textContent = `${gameState.categoryCorrect.academic} / 6`;

    renderResultRankAndSubtitle();
    setActiveView(dom.resultScreen);

    if (accuracy >= 60) {
      playSoundEffect("victory");
    }
  }

  function advanceRound() {
    if (!gameState.roundLocked) {
      return;
    }
    if (gameState.currentIndex + 1 < TOTAL_QUESTIONS) {
      gameState.currentIndex += 1;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function startGame() {
    stopTimer();
    if (gameState.soundEnabled) {
      getAudioContext();
    }
    gameState.deck = shuffleArray(QUESTION_BANK).slice(0, TOTAL_QUESTIONS);
    gameState.currentIndex = 0;
    gameState.score = 0;
    gameState.streak = 0;
    gameState.bestStreak = 0;
    gameState.correctCount = 0;
    gameState.totalTimeSpent = 0;
    gameState.categoryCorrect = { idiom: 0, academic: 0 };
    gameState.roundLocked = false;
    gameState.lastOutcome = null;

    updateHudStats();
    setActiveView(dom.gameScreen);
    renderQuestion();
  }

  function handleKeydown(event) {
    if (dom.gameScreen.hidden) {
      return;
    }

    if (!gameState.roundLocked && ["1", "2", "3", "4"].includes(event.key)) {
      const idx = Number(event.key) - 1;
      if (idx < gameState.currentOptions.length) {
        event.preventDefault();
        handleAnswer(idx, false);
      }
      return;
    }

    if (gameState.roundLocked && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      advanceRound();
    }
  }

  function bindEvents() {
    dom.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    if (dom.soundToggleBtn) {
      dom.soundToggleBtn.addEventListener("click", toggleSound);
    }

    dom.feedbackLangBtn.addEventListener("click", () => {
      const nextLang = gameState.uiLang === "es" ? "en" : "es";
      applyLanguage(nextLang);
    });

    dom.modeCards.forEach((card) => {
      card.addEventListener("click", () => selectMode(card.dataset.mode));
    });

    dom.startBtn.addEventListener("click", startGame);
    dom.nextBtn.addEventListener("click", advanceRound);
    dom.restartBtn.addEventListener("click", startGame);
    dom.changeModeBtn.addEventListener("click", () => {
      stopTimer();
      setActiveView(dom.startScreen);
    });

    document.addEventListener("keydown", handleKeydown);
  }

  function init() {
    loadSoundPreference();
    const initialLang = loadLanguagePreference();
    bindEvents();
    applyLanguage(initialLang);
    selectMode("en-to-es");
    setActiveView(dom.startScreen);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
