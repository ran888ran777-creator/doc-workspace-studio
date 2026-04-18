export type Locale = "en" | "ru";

export function normalizeLocale(value?: string | null): Locale {
  return value === "ru" ? "ru" : "en";
}

export const messages = {
  en: {
    appName: "Doc Workspace",
    appTagline: "Parse, inspect, summarize, and export documents.",
    nav: {
      home: "Home",
      dashboard: "Dashboard",
      newDocument: "New document",
      settings: "Settings",
      signIn: "Sign in",
      register: "Register"
    },
    language: {
      label: "Language",
      english: "EN",
      russian: "RU"
    },
    auth: {
      welcomeBack: "Welcome back",
      createAccount: "Create account",
      signIn: "Sign in",
      register: "Register",
      useCredentials: "Use your workspace credentials to continue.",
      createLocalAccount: "Create a local account for this Doc Workspace instance.",
      name: "Name",
      email: "Email",
      password: "Password",
      namePlaceholder: "Founding operator",
      emailPlaceholder: "you@example.com",
      passwordPlaceholder: "Minimum 8 characters",
      working: "Working...",
      needAccount: "Need an account?",
      haveAccount: "Already have an account?",
      authFailed: "Authentication failed.",
      unknownAuthError: "Unknown authentication error."
    },
    dashboard: {
      title: "Dashboard",
      yourDocuments: "Your documents",
      userDocumentsSuffix: "'s documents",
      empty: "No documents yet. Start with a public PDF URL or upload a file into storage-backed parsing.",
      untitled: "Untitled source",
      sourceFile: "File",
      sourceUrl: "URL"
    },
    newDocument: {
      eyebrow: "New document",
      title: "Create a parsing workspace",
      body: "Start narrow: upload a file to storage or paste a URL to a supported document. Firecrawl parses it, then the workspace layers summary, facts, and export on top."
    },
    marketing: {
      eyebrow: "Firecrawl x AI-процесс",
      coreLoop: "Core loop",
      coreLoopTitle: "Upload - Parse - Summarize - Export",
      coreLoopBody: "Built for finance packs, tenders, policies, contracts, and internal operations docs.",
      mvp: "Production-minded MVP",
      mvpBody: "Next.js, Prisma, DB-backed jobs, R2-compatible storage, Firecrawl parsing, and optional AI review.",
      parsingTitle: "Document parsing",
      parsingBody: "Keep raw Firecrawl responses and parsed markdown for auditability and retries.",
      aiTitle: "AI review layer",
      aiBody: "Run summaries, key facts, and later Q&A only after a stable parse is stored.",
      opsTitle: "Operational clarity",
      opsBody: "Every document has a source, status, queued jobs, export history, and failure reason."
    },
    document: {
      workspace: "Document workspace",
      cleaned: "Cleaned text",
      raw: "Raw parse",
      noParse: "No parsed markdown yet. Run parse first.",
      cleanedNote: "OCR normalization is applied automatically after parse.",
      overview: "Overview",
      noSummary: "No summary yet.",
      metadata: "Metadata",
      tables: "Tables",
      noTables: "No extracted tables available.",
      jobs: "Recent jobs",
      noJobs: "No jobs queued yet.",
      parseMode: "PDF mode",
      sourceFile: "File",
      sourceUrl: "URL"
    },
    actions: {
      pasteUrl: "Paste URL",
      uploadFile: "Upload file",
      title: "Document title",
      titlePlaceholder: "Procurement brief / Board pack / Policy update",
      url: "Public or signed URL",
      urlPlaceholder: "https://example.com/report.pdf",
      file: "File",
      pdfMode: "PDF parse mode",
      pdfModeHint: "Used for PDFs only. OCR is better for scanned documents.",
      auto: "Auto",
      ocr: "OCR",
      fast: "Fast",
      createWorkspace: "Create document workspace",
      creatingWorkspace: "Creating workspace...",
      createFailed: "Unable to create document.",
      createUnknownError: "Unknown error while creating document.",
      runParse: "Run parse",
      generateSummary: "Generate summary",
      exportMd: "Export .md",
      exportJson: "Export .json",
      queueing: "Queueing...",
      queued: "Job queued.",
      done: "Done.",
      actionFailed: "Action failed.",
      actionUnknownError: "Unknown action error.",
      askDocument: "Ask the document",
      askPlaceholder: "What are the deadlines, obligations, owners, or key decisions?",
      ask: "Ask",
      thinking: "Thinking...",
      askFailed: "Unable to answer question.",
      askUnknownError: "Unknown question error.",
      waitUntilReady: "Wait until parsing and summary complete before asking questions."
    },
    settings: {
      environment: "Environment",
      configuredProviders: "Configured providers",
      database: "Database",
      firecrawl: "Firecrawl",
      openai: "AI provider",
      storage: "Storage",
      connected: "Connected",
      configured: "Configured",
      missingDatabase: "Missing DATABASE_URL",
      missingFirecrawl: "Missing FIRECRAWL_API_KEY",
      missingOpenai: "Missing OPENAI_* or ANTHROPIC_*",
      missingStorage: "Missing R2_* env vars",
      account: "Account",
      signedInAs: "Signed in as",
      accountBody: "Local auth is cookie-backed with password hashing. Replace it in production only if you need SSO, password reset, or organization-level controls.",
      nextStep: "Next step",
      jobsTitle: "Background processing is DB-backed",
      jobsBody: "Parse and summary enqueue jobs and return immediately. The current runner is in-process for local MVP usage; replace it with Inngest or Trigger.dev if you need multi-instance reliability and retries."
    },
    status: {
      UPLOADED: "Queued",
      PARSING: "Parsing",
      PARSED: "Parsed",
      SUMMARIZING: "Summarizing",
      READY: "Ready",
      FAILED: "Failed"
    },
    jobs: {
      PARSE: "Parse",
      SUMMARY: "Summary",
      PENDING: "Pending",
      RUNNING: "Running",
      SUCCEEDED: "Succeeded",
      FAILED: "Failed"
    },
    logout: {
      signOut: "Sign out",
      signingOut: "Signing out..."
    }
  },
  ru: {
    appName: "Doc Workspace",
    appTagline: "Парсинг, просмотр, сводка и экспорт документов.",
    nav: {
      home: "Главная",
      dashboard: "Документы",
      newDocument: "Новый документ",
      settings: "Настройки",
      signIn: "Войти",
      register: "Регистрация"
    },
    language: {
      label: "Язык",
      english: "EN",
      russian: "RU"
    },
    auth: {
      welcomeBack: "С возвращением",
      createAccount: "Создать аккаунт",
      signIn: "Войти",
      register: "Регистрация",
      useCredentials: "Войдите с помощью учётных данных этого рабочего пространства.",
      createLocalAccount: "Создайте локальный аккаунт для этого экземпляра Doc Workspace.",
      name: "Имя",
      email: "Email",
      password: "Пароль",
      namePlaceholder: "Оператор проекта",
      emailPlaceholder: "you@example.com",
      passwordPlaceholder: "Минимум 8 символов",
      working: "Обработка...",
      needAccount: "Нет аккаунта?",
      haveAccount: "Уже есть аккаунт?",
      authFailed: "Не удалось выполнить вход.",
      unknownAuthError: "Неизвестная ошибка аутентификации."
    },
    dashboard: {
      title: "Панель",
      yourDocuments: "Ваши документы",
      userDocumentsSuffix: "",
      empty: "Документов пока нет. Начните с публичной ссылки на PDF или загрузите файл в хранилище для парсинга.",
      untitled: "Источник без названия",
      sourceFile: "Файл",
      sourceUrl: "URL"
    },
    newDocument: {
      eyebrow: "Новый документ",
      title: "Создать рабочее пространство документа",
      body: "Начните с узкого сценария: загрузите файл в хранилище или вставьте ссылку на поддерживаемый документ. Firecrawl разберёт его, а рабочее пространство добавит сверху сводку, факты и экспорт."
    },
    marketing: {
      eyebrow: "Firecrawl x AI workflow",
      coreLoop: "Основной цикл",
      coreLoopTitle: "Загрузка - Парсинг - Сводка - Экспорт",
      coreLoopBody: "Подходит для прайсов, тендеров, политик, договоров и внутренних операционных документов.",
      mvp: "Production-minded MVP",
      mvpBody: "Next.js, Prisma, фоновые задания в БД, R2-совместимое хранилище, парсинг через Firecrawl и опциональный AI-слой.",
      parsingTitle: "Парсинг документов",
      parsingBody: "Сохраняйте сырой ответ Firecrawl и распарсенный markdown для аудита, повторной обработки и отладки.",
      aiTitle: "AI-слой анализа",
      aiBody: "Запускайте сводки, ключевые факты и Q&A только после того, как в системе сохранён стабильный parse.",
      opsTitle: "Операционная ясность",
      opsBody: "У каждого документа есть источник, статус, очередь задач, история экспорта и причина сбоя."
    },
    document: {
      workspace: "Рабочее пространство документа",
      cleaned: "Очищенный текст",
      raw: "Сырой парсинг",
      noParse: "Результата парсинга пока нет. Сначала запустите парсинг.",
      cleanedNote: "Нормализация OCR применяется автоматически после парсинга.",
      overview: "Обзор",
      noSummary: "Сводки пока нет.",
      metadata: "Метаданные",
      tables: "Таблицы",
      noTables: "Извлечённых таблиц пока нет.",
      jobs: "Последние задачи",
      noJobs: "Очередь задач пока пуста.",
      parseMode: "Режим PDF",
      sourceFile: "Файл",
      sourceUrl: "URL"
    },
    actions: {
      pasteUrl: "Вставить URL",
      uploadFile: "Загрузить файл",
      title: "Название документа",
      titlePlaceholder: "Тендер / Board pack / Policy update",
      url: "Публичный или signed URL",
      urlPlaceholder: "https://example.com/report.pdf",
      file: "Файл",
      pdfMode: "Режим обработки PDF",
      pdfModeHint: "Используется только для PDF. OCR лучше подходит для сканов.",
      auto: "Авто",
      ocr: "OCR",
      fast: "Быстрый",
      createWorkspace: "Создать рабочее пространство документа",
      creatingWorkspace: "Создание рабочего пространства...",
      createFailed: "Не удалось создать документ.",
      createUnknownError: "Неизвестная ошибка при создании документа.",
      runParse: "Запустить парсинг",
      generateSummary: "Сгенерировать сводку",
      exportMd: "Экспорт .md",
      exportJson: "Экспорт .json",
      queueing: "Ставим в очередь...",
      queued: "Задача поставлена в очередь.",
      done: "Готово.",
      actionFailed: "Не удалось выполнить действие.",
      actionUnknownError: "Неизвестная ошибка действия.",
      askDocument: "Спросить документ",
      askPlaceholder: "Какие здесь дедлайны, обязательства, ответственные или ключевые решения?",
      ask: "Спросить",
      thinking: "Думаю...",
      askFailed: "Не удалось получить ответ.",
      askUnknownError: "Неизвестная ошибка вопроса.",
      waitUntilReady: "Дождитесь завершения парсинга и сводки, прежде чем задавать вопросы."
    },
    settings: {
      environment: "Окружение",
      configuredProviders: "Подключённые провайдеры",
      database: "База данных",
      firecrawl: "Firecrawl",
      openai: "AI-провайдер",
      storage: "Хранилище",
      connected: "Подключено",
      configured: "Настроено",
      missingDatabase: "Нет DATABASE_URL",
      missingFirecrawl: "Нет FIRECRAWL_API_KEY",
      missingOpenai: "Нет OPENAI_* или ANTHROPIC_*",
      missingStorage: "Нет переменных R2_*",
      account: "Аккаунт",
      signedInAs: "Вы вошли как",
      accountBody: "Локальная аутентификация работает через cookie и хеширование пароля. Для production меняйте её только если нужны SSO, сброс пароля или организационные ограничения.",
      nextStep: "Следующий шаг",
      jobsTitle: "Фоновая обработка хранится в БД",
      jobsBody: "Парсинг и сводка теперь ставятся в очередь и сразу возвращают ответ. Текущий runner работает in-process для локального MVP; замените его на Inngest или Trigger.dev, если нужна надёжность между несколькими инстансами и ретраи."
    },
    status: {
      UPLOADED: "В очереди",
      PARSING: "Парсинг",
      PARSED: "Разобрано",
      SUMMARIZING: "Сводка",
      READY: "Готово",
      FAILED: "Ошибка"
    },
    jobs: {
      PARSE: "Парсинг",
      SUMMARY: "Сводка",
      PENDING: "Ожидает",
      RUNNING: "В работе",
      SUCCEEDED: "Успешно",
      FAILED: "Ошибка"
    },
    logout: {
      signOut: "Выйти",
      signingOut: "Выход..."
    }
  }
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}
