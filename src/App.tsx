import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Bookmark,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Eye,
  FlaskConical,
  Folder,
  FolderOpen,
  GitBranch,
  HardDrive,
  HelpCircle,
  Languages,
  Layers,
  Lightbulb,
  Menu,
  Moon,
  PanelLeft,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sun,
  TestTube2,
  X,
} from 'lucide-react';
import { LESSONS, THEORY_QA, PRACTICAL_SOLUTIONS } from './data/curriculum';
import { PYTHON_CONCEPTS, ConceptLevel } from './data/pythonConcepts';
import { JAVA_CONCEPTS } from './data/javaConcepts';
import { SQL_CONCEPTS } from './data/sqlConcepts';
import { SQL_QUESTIONS } from './data/sqlQuestions';
import { getJavaCodeForLesson } from './data/javaSolutions';
import { getPrerequisitesForLesson } from './data/prerequisites';
import { EXTRA_THEORY_QA } from './data/theoryExtras';
import { JAVA_OOP_THEORY } from './data/javaTheory';
import { SQL_THEORY } from './data/sqlTheory';
import { GIT_QUESTIONS } from './data/gitQuestions';
import { JS_REACT_QUESTIONS } from './data/jsReactQuestions';
import { INTERVIEW_TOPICS } from './data/interviewPrep';
import { DATA_QA_TOPICS } from './data/dataAndQa';
import { OS_TOPICS } from './data/osTopics';
import { DBMS_TOPICS } from './data/dbmsTopics';
import { APTITUDE_TOPICS } from './data/aptitudeTopics';
import { SECURITY_TOPICS } from './data/securityTopics';
import { QA_TOPICS } from './data/qaTopics';
import { VERBAL_TOPICS } from './data/verbalTopics';
import { Language } from './types';

const ALL_THEORY_QA = [...THEORY_QA, ...EXTRA_THEORY_QA];
import { VisualStage } from './components/VisualStage';
import { SqlVisualStage } from './components/SqlVisualStage';
import { GitVisualStage } from './components/GitVisualStage';
import { JsReactVisualStage } from './components/JsReactVisualStage';
import { CodePanel } from './components/CodePanel';
import { SqlCodePanel } from './components/SqlCodePanel';
import { TestCasesPanel } from './components/TestCasesPanel';
import { PythonConceptsView, cleanTitle } from './components/PythonConceptsView';
import { TheoryView } from './components/TheoryView';
import { InterviewPrepView } from './components/InterviewPrepView';
import { DataQaView } from './components/DataQaView';
import { JsCodingPracticeView } from './components/JsCodingPracticeView';
import { AskChatGptButton } from './components/AskChatGptButton';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { MockTimerPill } from './components/MockTimerPill';
import { TrackDropdown } from './components/TrackDropdown';
import { WelcomeGuideModal } from './components/WelcomeGuideModal';
import { BookmarkNotesBar } from './components/BookmarkNotesBar';
import { ProgressDashboardModal } from './components/ProgressDashboardModal';
import { DbmsView, AptitudeView } from './components/DbmsAptitudeViews';
import { SecurityView } from './components/SecurityView';
import { SecurityMcqQuiz } from './components/SecurityMcqQuiz';
import { SqlMcqQuiz } from './components/SqlMcqQuiz';
import { SECURITY_SCENARIO_MCQS } from './data/securityScenarioMcqs';
import { QA_MCQS } from './data/qaMcqs';
import { VERBAL_MCQS } from './data/verbalMcqs';
import { Analytics } from '@vercel/analytics/react';
import { applyPageSeo } from './utils/seo';

type AppMode = 'dsa' | 'python' | 'theory' | 'git' | 'jsreact' | 'interview' | 'dataqa' | 'os' | 'dbms' | 'aptitude' | 'security' | 'qa' | 'verbal' | 'sqlmcq';

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function parseUrlState(): {
  language: Language;
  mode: AppMode;
  lessonId: string;
  conceptId: string;
  sqlId: number;
  gitId: number;
  jsReactId: number;
  osId: number;
  dataQaId: number;
  interviewId: number;
  dbmsId: number;
  aptitudeId: number;
  securityId: number;
  qaId: number;
  verbalId: number;
  notFound: boolean;
} {
  const path = window.location.pathname.toLowerCase();
  const segments = path.split('/').filter(Boolean);

  const KNOWN_ROOTS = new Set(['python', 'java', 'sql', 'sql-mcq', 'git', 'js-react', 'interview-prep', 'ds-qa', 'os', 'dbms', 'aptitude', 'security', 'qa', 'verbal']);
  let notFound = segments.length > 0 && !KNOWN_ROOTS.has(segments[0]);

  const language: Language =
    segments[0] === 'java' ? 'java' : segments[0] === 'sql' ? 'sql' : 'python';
  let mode: AppMode = 'dsa';
  let lessonId = LESSONS[0]?.id || '1';
  let conceptId = (
    language === 'java' ? JAVA_CONCEPTS : language === 'sql' ? SQL_CONCEPTS : PYTHON_CONCEPTS
  )[0].id;
  let sqlId = 1;
  let gitId = 1;
  let jsReactId = 1;
  let osId = 1;
  let dataQaId = 1;
  let interviewId = 1;
  let dbmsId = 1;
  let aptitudeId = 1;
  let securityId = 1;
  let qaId = 1;
  let verbalId = 1;

  const numId = (idx: number) => {
    const n = Number(segments[idx]);
    return Number.isFinite(n) && n >= 1 ? n : 1;
  };
  const checkBounds = (idx: number, max: number) => {
    if (segments[idx] !== undefined) {
      const n = Number(segments[idx]);
      if (!Number.isFinite(n) || n < 1 || n > max) notFound = true;
    }
  };

  if (segments[1] === 'concepts') {
    mode = 'python';
    if (segments[2]) {
      const list =
        language === 'java' ? JAVA_CONCEPTS : language === 'sql' ? SQL_CONCEPTS : PYTHON_CONCEPTS;
      const found = list.find((c) => c.id.toLowerCase() === segments[2]);
      if (found) conceptId = found.id;
    }
  } else if (segments[1] === 'theory') {
    mode = 'theory';
  } else if (segments[1] === 'git' || segments[0] === 'git') {
    mode = 'git';
    const idxPos = segments[0] === 'git' ? 1 : 2;
    gitId = numId(idxPos);
    checkBounds(idxPos, GIT_QUESTIONS.length);
  } else if (segments[1] === 'js-react' || segments[0] === 'js-react') {
    mode = 'jsreact';
    const idxPos = segments[0] === 'js-react' ? 1 : 2;
    jsReactId = numId(idxPos);
    checkBounds(idxPos, JS_REACT_QUESTIONS.length);
  } else if (segments[1] === 'interview-prep' || segments[0] === 'interview-prep') {
    mode = 'interview';
    const idxPos = segments[0] === 'interview-prep' ? 1 : 2;
    interviewId = numId(idxPos);
    checkBounds(idxPos, INTERVIEW_TOPICS.length);
  } else if (segments[1] === 'ds-qa' || segments[0] === 'ds-qa') {
    mode = 'dataqa';
    const idxPos = segments[0] === 'ds-qa' ? 1 : 2;
    dataQaId = numId(idxPos);
    checkBounds(idxPos, DATA_QA_TOPICS.length);
  } else if (segments[1] === 'os' || segments[0] === 'os') {
    mode = 'os';
    const idxPos = segments[0] === 'os' ? 1 : 2;
    osId = numId(idxPos);
    checkBounds(idxPos, OS_TOPICS.length);
  } else if (segments[1] === 'dbms' || segments[0] === 'dbms') {
    mode = 'dbms';
    const idxPos = segments[0] === 'dbms' ? 1 : 2;
    dbmsId = numId(idxPos);
    checkBounds(idxPos, DBMS_TOPICS.length);
  } else if (segments[1] === 'aptitude' || segments[0] === 'aptitude') {
    mode = 'aptitude';
    const idxPos = segments[0] === 'aptitude' ? 1 : 2;
    aptitudeId = numId(idxPos);
    checkBounds(idxPos, APTITUDE_TOPICS.length);
  } else if (segments[1] === 'security' || segments[0] === 'security') {
    mode = 'security';
    const idxPos = segments[0] === 'security' ? 1 : 2;
    securityId = numId(idxPos);
    checkBounds(idxPos, SECURITY_TOPICS.length);
  } else if (segments[1] === 'qa' || segments[0] === 'qa') {
    mode = 'qa';
    const idxPos = segments[0] === 'qa' ? 1 : 2;
    qaId = numId(idxPos);
    checkBounds(idxPos, QA_TOPICS.length);
  } else if (segments[1] === 'verbal' || segments[0] === 'verbal') {
    mode = 'verbal';
    const idxPos = segments[0] === 'verbal' ? 1 : 2;
    verbalId = numId(idxPos);
    checkBounds(idxPos, VERBAL_TOPICS.length);
  } else if (segments[1] === 'sql-mcq' || segments[0] === 'sql-mcq') {
    mode = 'sqlmcq';
  } else if (language === 'sql') {
    sqlId = numId(2);
    checkBounds(2, SQL_QUESTIONS.length);
  } else {
    const maybeId = segments[2] || segments[1];
    if (maybeId) {
      const found = LESSONS.find((l) => l.id === maybeId);
      if (found) lessonId = found.id;
      else if (segments[1] !== 'dsa' || segments[2]) notFound = true;
    }
  }

  return { language, mode, lessonId, conceptId, sqlId, gitId, jsReactId, osId, dataQaId, interviewId, dbmsId, aptitudeId, securityId, qaId, verbalId, notFound };
}

function buildUrl(
  language: Language,
  mode: AppMode,
  lessonId: string,
  conceptId: string,
  gitId?: number,
  jsReactId?: number,
  interviewId?: number,
  dataQaId?: number,
  osId?: number,
  sqlId?: number,
  dbmsId?: number,
  aptitudeId?: number,
  securityId?: number,
  qaId?: number,
  verbalId?: number
): string {
  const base = language === 'java' ? '/java' : language === 'sql' ? '/sql' : '/python';
  if (mode === 'python') return `${base}/concepts/${conceptId}`;
  if (mode === 'theory') return `${base}/theory`;
  if (mode === 'git') return `/git/${gitId || 1}`;
  if (mode === 'jsreact') return `/js-react/${jsReactId || 1}`;
  if (mode === 'interview') return `/interview-prep/${interviewId || 1}`;
  if (mode === 'dataqa') return `/ds-qa/${dataQaId || 1}`;
  if (mode === 'os') return `/os/${osId || 1}`;
  if (mode === 'dbms') return `/dbms/${dbmsId || 1}`;
  if (mode === 'aptitude') return `/aptitude/${aptitudeId || 1}`;
  if (mode === 'security') return `/security/${securityId || 1}`;
  if (mode === 'qa') return `/qa/${qaId || 1}`;
  if (mode === 'verbal') return `/verbal/${verbalId || 1}`;
  if (mode === 'sqlmcq') return '/sql-mcq';
  if (language === 'sql') return `/sql/dsa/${sqlId || 1}`;
  return `${base}/dsa/${lessonId}`;
}

export default function App() {
  const initial = useMemo(() => parseUrlState(), []);
  const [mode, setMode] = useState<AppMode>(initial.mode);
  const [language, setLanguage] = useState<Language>(() => {
    const path = window.location.pathname.toLowerCase();
    if (path.startsWith('/java')) return 'java';
    if (path.startsWith('/sql')) return 'sql';
    if (path.startsWith('/python')) return 'python';
    return (localStorage.getItem('dsa_lang') as Language) || initial.language;
  });
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth > 1024 : true
  );
  const closeMobileSidebar = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  }, []);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [globalSearchOpen, setGlobalSearchOpen] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(() => !localStorage.getItem('LayerUp_onboarded'));
  const closeGuide = useCallback(() => {
    localStorage.setItem('LayerUp_onboarded', '1');
    setGuideOpen(false);
  }, []);

  // Bookmarks, Personal Notes, Daily Streak & Progress Dashboard
  const [savedOnly, setSavedOnly] = useState<boolean>(false);
  const [dashboardOpen, setDashboardOpen] = useState<boolean>(false);
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('LayerUp_bookmarks') || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch {
      return new Set();
    }
  });
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('LayerUp_notes') || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  });
  const [streak, setStreak] = useState<{ count: number; lastDate: string }>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('LayerUp_streak') || '{}');
      if (typeof raw?.count === 'number' && typeof raw?.lastDate === 'string') return raw;
    } catch { /* ignore */ }
    return { count: 0, lastDate: '' };
  });

  const recordActivity = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    const yday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    setStreak((prev) => {
      if (prev.lastDate === today) return prev;
      const nextCount = prev.lastDate === yday ? prev.count + 1 : 1;
      const next = { count: nextCount, lastDate: today };
      localStorage.setItem('LayerUp_streak', JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((key: string) => {
    recordActivity();
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      localStorage.setItem('LayerUp_bookmarks', JSON.stringify(Array.from(next)));
      return next;
    });
  }, [recordActivity]);

  const updateNote = useCallback((key: string, val: string) => {
    if (val.trim()) recordActivity();
    setNotes((prev) => {
      const next = { ...prev };
      if (val) next[key] = val;
      else delete next[key];
      localStorage.setItem('LayerUp_notes', JSON.stringify(next));
      return next;
    });
  }, [recordActivity]);

  // DSA Lab state
  const [dsaPracticeMode, setDsaPracticeMode] = useState<'visual' | 'testcases'>('visual');
  const [lessonId, setLessonId] = useState<string>(initial.lessonId);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [hintOpen, setHintOpen] = useState<boolean>(false);
  const [openWeeks, setOpenWeeks] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
  });

  // Python / Java Concepts state
  const [conceptId, setConceptId] = useState<string>(initial.conceptId);
  const [returnToDsa, setReturnToDsa] = useState<boolean>(false);
  const [openTheoryId, setOpenTheoryId] = useState<number | null>(null);

  // Resizable panel widths
  const [sidebarWidth, setSidebarWidth] = useState<number>(() => {
    const saved = Number(localStorage.getItem('dsa_sidebar_w'));
    return saved >= 200 && saved <= 460 ? saved : 276;
  });
  const [rightWidth, setRightWidth] = useState<number>(() => {
    const saved = Number(localStorage.getItem('dsa_right_w'));
    return saved >= 280 && saved <= 640 ? saved : 390;
  });
  const [codeHeight, setCodeHeight] = useState<number>(() => {
    const saved = Number(localStorage.getItem('dsa_code_h'));
    return saved >= 140 && saved <= 560 ? saved : 270;
  });
  const [draggingPane, setDraggingPane] = useState<'left' | 'right' | 'code' | null>(null);

  const startDragCode = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setDraggingPane('code');
      const startY = e.clientY;
      const initH = codeHeight;
      const onMove = (mv: MouseEvent) => {
        const next = Math.min(560, Math.max(140, initH + (mv.clientY - startY)));
        setCodeHeight(next);
        localStorage.setItem('dsa_code_h', String(next));
      };
      const onUp = () => {
        setDraggingPane(null);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [codeHeight]
  );

  const startDrag = useCallback((pane: 'left' | 'right', e: React.MouseEvent) => {
    e.preventDefault();
    setDraggingPane(pane);
    const startX = e.clientX;
    const initLeft = sidebarWidth;
    const initRight = rightWidth;

    const onMove = (mv: MouseEvent) => {
      const dx = mv.clientX - startX;
      if (pane === 'left') {
        const next = Math.min(460, Math.max(200, initLeft + dx));
        setSidebarWidth(next);
        localStorage.setItem('dsa_sidebar_w', String(next));
      } else {
        const next = Math.min(640, Math.max(280, initRight - dx));
        setRightWidth(next);
        localStorage.setItem('dsa_right_w', String(next));
      }
    };

    const onUp = () => {
      setDraggingPane(null);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [sidebarWidth, rightWidth]);
  // SQL 81 state
  const [sqlQId, setSqlQId] = useState<number>(initial.sqlId);
  const [sqlStepIdx, setSqlStepIdx] = useState<number>(0);
  const [sqlPlaying, setSqlPlaying] = useState<boolean>(false);

  // OS & Classic Interview state
  const [osId, setOsId] = useState<number>(initial.osId);
  const [dbmsId, setDbmsId] = useState<number>(initial.dbmsId);
  const [aptitudeId, setAptitudeId] = useState<number>(initial.aptitudeId);
  const [securityId, setSecurityId] = useState<number>(initial.securityId);
  const [securityQaIdx, setSecurityQaIdx] = useState<number | null>(null);
  const [securityTier, setSecurityTier] = useState<'all' | 'basic' | 'advanced' | 'qa' | 'mcq' | 'scenario'>('all');
  const [qaId, setQaId] = useState<number>(initial.qaId);
  const [qaSubIdx, setQaSubIdx] = useState<number | null>(null);
  const [qaTier, setQaTier] = useState<'all' | 'basic' | 'advanced' | 'qa' | 'mcq'>('all');
  const [verbalId, setVerbalId] = useState<number>(initial.verbalId);
  const [verbalTier, setVerbalTier] = useState<'all' | 'basic' | 'advanced' | 'mcq'>('all');
  const [notFound, setNotFound] = useState<boolean>(initial.notFound);

  // Data Science & Automation QA state
  const [dataQaId, setDataQaId] = useState<number>(initial.dataQaId);

  // Interview Prep state
  const [interviewId, setInterviewId] = useState<number>(initial.interviewId);

  // JS / React 100 state
  const [jsReactSubMode, setJsReactSubMode] = useState<'concepts' | 'coding'>('concepts');
  const [jsReactQId, setJsReactQId] = useState<number>(initial.jsReactId);
  const [jsReactStepIdx, setJsReactStepIdx] = useState<number>(0);
  const [jsReactPlaying, setJsReactPlaying] = useState<boolean>(false);

  // Git 50 state
  const [gitQId, setGitQId] = useState<number>(initial.gitId);
  const [gitStepIdx, setGitStepIdx] = useState<number>(0);
  const [gitPlaying, setGitPlaying] = useState<boolean>(false);

  // Theory & Patterns sidebar state
  const [theoryTab, setTheoryTab] = useState<'theory' | 'practical'>('theory');
  const [selectedTheoryId, setSelectedTheoryId] = useState<number>(THEORY_QA[0].id);
  const [selectedPracticalId, setSelectedPracticalId] = useState<number>(PRACTICAL_SOLUTIONS[0].id);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('dsa_theme') as 'light' | 'dark') || 'light';
  });

  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dsa_solved') || '[]');
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  });

  const lessonIdx = Math.max(
    0,
    LESSONS.findIndex((l) => l.id === lessonId)
  );
  const lesson = LESSONS[lessonIdx] || LESSONS[0];
  const steps = lesson.steps;
  const currentStep = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];

  const activeConcepts =
    language === 'java' ? JAVA_CONCEPTS : language === 'sql' ? SQL_CONCEPTS : PYTHON_CONCEPTS;
  const conceptIdx = Math.max(
    0,
    activeConcepts.findIndex((c) => c.id === conceptId)
  );
  const currentConcept = activeConcepts[conceptIdx] || activeConcepts[0];

  useEffect(() => {
    localStorage.setItem('dsa_lang', language);
    const list =
      language === 'java' ? JAVA_CONCEPTS : language === 'sql' ? SQL_CONCEPTS : PYTHON_CONCEPTS;
    if (!list.some((c) => c.id === conceptId)) {
      setConceptId(list[0].id);
    }
    if (language === 'sql' && selectedTheoryId < 201) {
      setTheoryTab('theory');
      setSelectedTheoryId(SQL_THEORY[0].id);
    } else if (language !== 'sql' && selectedTheoryId >= 201) {
      setSelectedTheoryId(ALL_THEORY_QA[0].id);
    }
  }, [language, conceptId, selectedTheoryId]);

  // Keep URL synced to /python/... or /java/... after user navigates (keep / on initial visit)
  const hasNavigatedRef = useRef(window.location.pathname !== '/');
  useEffect(() => {
    if (notFound) return;
    if (!hasNavigatedRef.current) {
      hasNavigatedRef.current = true;
      return;
    }
    const nextUrl = buildUrl(language, mode, lessonId, conceptId, gitQId, jsReactQId, interviewId, dataQaId, osId, sqlQId, dbmsId, aptitudeId, securityId, qaId, verbalId);
    if (window.location.pathname !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [notFound, language, mode, lessonId, conceptId, gitQId, jsReactQId, interviewId, dataQaId, osId, sqlQId, dbmsId, aptitudeId, securityId, qaId, verbalId]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseUrlState();
      setLanguage(parsed.language);
      setMode(parsed.mode);
      setLessonId(parsed.lessonId);
      setConceptId(parsed.conceptId);
      setSecurityId(parsed.securityId);
      setQaId(parsed.qaId);
      setVerbalId(parsed.verbalId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dsa_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('dsa_solved', JSON.stringify(Array.from(solvedIds)));
  }, [solvedIds]);

  const selectLesson = useCallback((id: string) => {
    setLessonId(id);
    setStepIdx(0);
    setPlaying(false);
    setHintOpen(false);
    setOpenTheoryId(null);
    const target = LESSONS.find((l) => l.id === id);
    if (target) {
      setOpenWeeks((prev) => ({ ...prev, [target.week]: true }));
    }
  }, []);

  const activeSqlQ = SQL_QUESTIONS.find((s) => s.id === sqlQId) || SQL_QUESTIONS[0];
  const activeSqlStep = activeSqlQ.steps[Math.min(sqlStepIdx, activeSqlQ.steps.length - 1)] || activeSqlQ.steps[0];

  useEffect(() => {
    if (!sqlPlaying || mode !== 'dsa' || language !== 'sql') return;
    const timer = setInterval(() => {
      setSqlStepIdx((prev) => {
        if (prev >= activeSqlQ.steps.length - 1) {
          setSqlPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [sqlPlaying, mode, language, activeSqlQ.steps.length]);

  const activeJsReactQ = JS_REACT_QUESTIONS.find((j) => j.id === jsReactQId) || JS_REACT_QUESTIONS[0];
  const activeJsReactStep =
    activeJsReactQ.steps[Math.min(jsReactStepIdx, activeJsReactQ.steps.length - 1)] ||
    activeJsReactQ.steps[0];

  useEffect(() => {
    if (!jsReactPlaying || mode !== 'jsreact') return;
    const timer = setInterval(() => {
      setJsReactStepIdx((prev) => {
        if (prev >= activeJsReactQ.steps.length - 1) {
          setJsReactPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1300);
    return () => clearInterval(timer);
  }, [jsReactPlaying, mode, activeJsReactQ.steps.length]);

  const activeGitQ = GIT_QUESTIONS.find((g) => g.id === gitQId) || GIT_QUESTIONS[0];
  const activeGitStep = activeGitQ.steps[Math.min(gitStepIdx, activeGitQ.steps.length - 1)] || activeGitQ.steps[0];

  // Dynamic per-page SEO metadata, canonical URL & JSON-LD Schema
  useEffect(() => {
    const path = buildUrl(language, mode, lessonId, conceptId, gitQId, jsReactQId, interviewId, dataQaId, osId, sqlQId, dbmsId, aptitudeId, securityId, qaId, verbalId);
    const langName = language === 'java' ? 'Java' : language === 'sql' ? 'SQL' : 'Python';

    if (mode === 'git') {
      const t = cleanTitle(activeGitQ.title);
      applyPageSeo({
        title: `${t} · Git & GitHub Visual Guide | Stack Up`,
        description: activeGitQ.answer,
        path,
        section: 'Git & GitHub',
        itemTitle: t,
      });
    } else if (mode === 'jsreact') {
      const t = jsReactSubMode === 'coding' ? `${lesson.title} in JavaScript` : cleanTitle(activeJsReactQ.title);
      applyPageSeo({
        title: `${t} · JS & React Studio | Stack Up`,
        description: jsReactSubMode === 'coding' ? lesson.concept : activeJsReactQ.answer,
        path,
        section: 'JS & React',
        itemTitle: t,
      });
    } else if (mode === 'os') {
      const o = OS_TOPICS.find((x) => x.id === osId) || OS_TOPICS[0];
      const t = cleanTitle(o.title);
      applyPageSeo({
        title: `${t} · Operating Systems | Stack Up`,
        description: o.summary,
        path,
        section: 'Operating Systems',
        itemTitle: t,
      });
    } else if (mode === 'dbms') {
      const d = DBMS_TOPICS.find((x) => x.id === dbmsId) || DBMS_TOPICS[0];
      const t = cleanTitle(d.title);
      applyPageSeo({
        title: `${t} · DBMS | Stack Up`,
        description: d.summary,
        path,
        section: 'DBMS',
        itemTitle: t,
      });
    } else if (mode === 'security') {
      const s = SECURITY_TOPICS.find((x) => x.id === securityId) || SECURITY_TOPICS[0];
      const t = cleanTitle(s.title);
      applyPageSeo({
        title: `${t} · IT Security | Stack Up`,
        description: s.summary,
        path,
        section: 'IT Security',
        itemTitle: t,
      });
    } else if (mode === 'qa') {
      const q = QA_TOPICS.find((x) => x.id === qaId) || QA_TOPICS[0];
      const t = cleanTitle(q.title);
      applyPageSeo({
        title: `${t} · Software QA | Stack Up`,
        description: q.summary,
        path,
        section: 'Software QA',
        itemTitle: t,
      });
    } else if (mode === 'verbal') {
      const v = VERBAL_TOPICS.find((x) => x.id === verbalId) || VERBAL_TOPICS[0];
      const t = cleanTitle(v.title);
      applyPageSeo({
        title: `${t} · Verbal Ability | Stack Up`,
        description: v.summary,
        path,
        section: 'Verbal Ability',
        itemTitle: t,
      });
    } else if (mode === 'sqlmcq') {
      applyPageSeo({
        title: '500 SQL MCQs + Query Check | Stack Up',
        description: '500 SQL MCQs across Theory, Find the Bug, Expected Output, and Queries with Write Query & ChatGPT verification.',
        path,
        section: 'SQL 500 MCQ',
        itemTitle: '500 SQL MCQs',
      });
    } else if (mode === 'aptitude') {
      const a = APTITUDE_TOPICS.find((x) => x.id === aptitudeId) || APTITUDE_TOPICS[0];
      const t = cleanTitle(a.title);
      applyPageSeo({
        title: `${t} · Aptitude Tricks & Formulas | Stack Up`,
        description: a.summary,
        path,
        section: 'Aptitude',
        itemTitle: t,
      });
    } else if (mode === 'dataqa') {
      const d = DATA_QA_TOPICS.find((x) => x.id === dataQaId) || DATA_QA_TOPICS[0];
      const t = cleanTitle(d.title);
      applyPageSeo({
        title: `${t} · ${d.track} | Stack Up`,
        description: d.summary,
        path,
        section: d.track,
        itemTitle: t,
      });
    } else if (mode === 'interview') {
      const it = INTERVIEW_TOPICS.find((x) => x.id === interviewId) || INTERVIEW_TOPICS[0];
      const t = cleanTitle(it.title);
      applyPageSeo({
        title: `${t} · Interview Prep | Stack Up`,
        description: it.summary,
        path,
        section: it.category,
        itemTitle: t,
      });
    } else if (mode === 'python') {
      const t = cleanTitle(currentConcept.title);
      applyPageSeo({
        title: `${t} · ${langName} Concepts | Stack Up`,
        description: currentConcept.summary,
        path,
        section: `${langName} Concepts`,
        itemTitle: t,
      });
    } else if (mode === 'theory') {
      const allT = language === 'sql' ? SQL_THEORY : language === 'java' ? [...JAVA_OOP_THEORY, ...ALL_THEORY_QA] : ALL_THEORY_QA;
      const th = allT.find((x) => x.id === selectedTheoryId) || allT[0];
      applyPageSeo({
        title: `${th.question} · ${langName} Theory | Stack Up`,
        description: th.answer,
        path,
        section: `${langName} Theory`,
        itemTitle: th.question,
      });
    } else if (language === 'sql') {
      const t = cleanTitle(activeSqlQ.title);
      applyPageSeo({
        title: `${t} · SQL Query Practice | Stack Up`,
        description: activeSqlQ.concept || `Interactive SQL query visualization for ${t}`,
        path,
        section: 'SQL Lab',
        itemTitle: t,
      });
    } else {
      applyPageSeo({
        title: `${lesson.title} (${langName}) · Day ${lesson.day} DSA | Stack Up`,
        description: `${lesson.concept} Solved step-by-step in ${langName} with ${lesson.howToThink.complexity}.`,
        path,
        section: `${langName} DSA`,
        itemTitle: lesson.title,
      });
    }
  }, [
    language, mode, lessonId, conceptId, gitQId, jsReactQId, jsReactSubMode,
    interviewId, dataQaId, osId, selectedTheoryId, lesson, currentConcept,
    activeSqlQ, activeGitQ, activeJsReactQ,
  ]);

  useEffect(() => {
    if (!gitPlaying || mode !== 'git') return;
    const timer = setInterval(() => {
      setGitStepIdx((prev) => {
        if (prev >= activeGitQ.steps.length - 1) {
          setGitPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1300);
    return () => clearInterval(timer);
  }, [gitPlaying, mode, activeGitQ.steps.length]);

  useEffect(() => {
    if (!playing || mode !== 'dsa') return;
    const ms = Math.round(1100 / speed);
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, ms);
    return () => clearInterval(timer);
  }, [playing, speed, steps.length, mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen((o) => !o);
        return;
      }
      if (mode !== 'dsa') return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.min(steps.length - 1, p + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.max(0, p - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [steps.length, mode]);

  const toggleSolved = (id: string) => {
    recordActivity();
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleJumpNextUnsolved = useCallback(() => {
    const next = LESSONS.find((l) => !solvedIds.has(l.id)) || LESSONS[0];
    if (next) {
      if (language === 'sql') setLanguage('python');
      setMode('dsa');
      selectLesson(next.id);
    }
  }, [solvedIds, language, selectLesson]);

  const handleExportProgress = useCallback(() => {
    const payload = {
      solvedIds: Array.from(solvedIds),
      bookmarks: Array.from(bookmarks),
      notes,
      streak,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'StackUp-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [solvedIds, bookmarks, notes, streak]);

  const handleImportProgress = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed.solvedIds)) {
        const nextSolved = new Set<string>(parsed.solvedIds);
        setSolvedIds(nextSolved);
      }
      if (Array.isArray(parsed.bookmarks)) {
        const nextBm = new Set<string>(parsed.bookmarks);
        setBookmarks(nextBm);
        localStorage.setItem('LayerUp_bookmarks', JSON.stringify(Array.from(nextBm)));
      }
      if (parsed.notes && typeof parsed.notes === 'object') {
        setNotes(parsed.notes);
        localStorage.setItem('LayerUp_notes', JSON.stringify(parsed.notes));
      }
      if (parsed.streak && typeof parsed.streak.count === 'number') {
        setStreak(parsed.streak);
        localStorage.setItem('LayerUp_streak', JSON.stringify(parsed.streak));
      }
    } catch { /* ignore invalid JSON */ }
  }, []);

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.5, 2];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
  };

  const weeks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const map = new Map<
      number,
      { week: number; title: string; days: Map<number, { day: number; title: string; items: typeof LESSONS }> }
    >();
    for (const l of LESSONS) {
      if (savedOnly && !bookmarks.has(`dsa:${l.id}`)) continue;
      if (
        q &&
        !l.title.toLowerCase().includes(q) &&
        !l.dayTitle.toLowerCase().includes(q) &&
        !l.difficulty.toLowerCase().includes(q)
      ) {
        continue;
      }
      if (!map.has(l.week)) {
        map.set(l.week, { week: l.week, title: l.weekTitle, days: new Map() });
      }
      const w = map.get(l.week)!;
      if (!w.days.has(l.day)) {
        w.days.set(l.day, { day: l.day, title: l.dayTitle, items: [] });
      }
      w.days.get(l.day)!.items.push(l);
    }
    return Array.from(map.values());
  }, [searchQuery, savedOnly, bookmarks]);

  const conceptGroups = useMemo(() => {
    const levels: ConceptLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
    const q = searchQuery.trim().toLowerCase();
    return levels.map((lvl) => ({
      level: lvl,
      items: activeConcepts.filter(
        (c) =>
          c.level === lvl &&
          (!q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
      ),
    }));
  }, [searchQuery, activeConcepts]);

  const pct = Math.round((solvedIds.size / LESSONS.length) * 100);
  const isSolved = solvedIds.has(lesson.id);
  const isLanguageTrack = mode === 'dsa' || mode === 'python' || mode === 'theory';

  const trackProgress = useMemo(() => {
    if (mode === 'os') {
      const idx = Math.max(1, OS_TOPICS.findIndex((o) => o.id === osId) + 1);
      return { name: 'OS & Coding', done: idx, total: OS_TOPICS.length, label: `${idx}/${OS_TOPICS.length}`, pct: Math.round((idx / OS_TOPICS.length) * 100) };
    }
    if (mode === 'interview') {
      const idx = Math.max(1, INTERVIEW_TOPICS.findIndex((t) => t.id === interviewId) + 1);
      return { name: 'Interview Prep', done: idx, total: INTERVIEW_TOPICS.length, label: `${idx}/${INTERVIEW_TOPICS.length}`, pct: Math.round((idx / INTERVIEW_TOPICS.length) * 100) };
    }
    if (mode === 'dataqa') {
      const idx = Math.max(1, DATA_QA_TOPICS.findIndex((d) => d.id === dataQaId) + 1);
      return { name: 'DS & QA', done: idx, total: DATA_QA_TOPICS.length, label: `${idx}/${DATA_QA_TOPICS.length}`, pct: Math.round((idx / DATA_QA_TOPICS.length) * 100) };
    }
    if (mode === 'dbms') {
      const idx = Math.max(1, DBMS_TOPICS.findIndex((d) => d.id === dbmsId) + 1);
      return { name: 'DBMS', done: idx, total: DBMS_TOPICS.length, label: `${idx}/${DBMS_TOPICS.length}`, pct: Math.round((idx / DBMS_TOPICS.length) * 100) };
    }
    if (mode === 'security') {
      const idx = Math.max(1, SECURITY_TOPICS.findIndex((s) => s.id === securityId) + 1);
      return { name: 'IT Security', done: idx, total: SECURITY_TOPICS.length, label: `${idx}/${SECURITY_TOPICS.length}`, pct: Math.round((idx / SECURITY_TOPICS.length) * 100) };
    }
    if (mode === 'qa') {
      const idx = Math.max(1, QA_TOPICS.findIndex((q) => q.id === qaId) + 1);
      return { name: 'Software QA', done: idx, total: QA_TOPICS.length, label: `${idx}/${QA_TOPICS.length}`, pct: Math.round((idx / QA_TOPICS.length) * 100) };
    }
    if (mode === 'verbal') {
      const idx = Math.max(1, VERBAL_TOPICS.findIndex((v) => v.id === verbalId) + 1);
      return { name: 'Verbal Ability', done: idx, total: VERBAL_TOPICS.length, label: `${idx}/${VERBAL_TOPICS.length}`, pct: Math.round((idx / VERBAL_TOPICS.length) * 100) };
    }
    if (mode === 'sqlmcq') {
      return { name: 'SQL 500 MCQ', done: 500, total: 500, label: '500 MCQ', pct: 100 };
    }
    if (mode === 'aptitude') {
      const idx = Math.max(1, APTITUDE_TOPICS.findIndex((a) => a.id === aptitudeId) + 1);
      return { name: 'Aptitude', done: idx, total: APTITUDE_TOPICS.length, label: `${idx}/${APTITUDE_TOPICS.length}`, pct: Math.round((idx / APTITUDE_TOPICS.length) * 100) };
    }
    if (mode === 'git') {
      const idx = Math.max(1, GIT_QUESTIONS.findIndex((g) => g.id === gitQId) + 1);
      return { name: 'Git & GitHub', done: idx, total: GIT_QUESTIONS.length, label: `${idx}/${GIT_QUESTIONS.length}`, pct: Math.round((idx / GIT_QUESTIONS.length) * 100) };
    }
    if (mode === 'jsreact' && jsReactSubMode === 'concepts') {
      const idx = Math.max(1, JS_REACT_QUESTIONS.findIndex((j) => j.id === jsReactQId) + 1);
      return { name: 'JS / React', done: idx, total: JS_REACT_QUESTIONS.length, label: `${idx}/${JS_REACT_QUESTIONS.length}`, pct: Math.round((idx / JS_REACT_QUESTIONS.length) * 100) };
    }
    if (mode === 'dsa' && language === 'sql') {
      const idx = Math.max(1, SQL_QUESTIONS.findIndex((s) => s.id === sqlQId) + 1);
      return { name: 'SQL Lab', done: idx, total: SQL_QUESTIONS.length, label: `${idx}/${SQL_QUESTIONS.length}`, pct: Math.round((idx / SQL_QUESTIONS.length) * 100) };
    }
    return { name: language === 'java' ? 'Java DSA' : 'Python DSA', done: solvedIds.size, total: LESSONS.length, label: `${solvedIds.size}/${LESSONS.length}`, pct };
  }, [mode, language, jsReactSubMode, osId, interviewId, dataQaId, dbmsId, securityId, qaId, verbalId, aptitudeId, gitQId, jsReactQId, sqlQId, solvedIds.size, pct]);

  const navArrows = useMemo(() => {
    let canPrev = false;
    let canNext = false;
    let onPrevItem = () => { };
    let onNextItem = () => { };

    if (mode === 'git') {
      const i = GIT_QUESTIONS.findIndex((g) => g.id === gitQId);
      canPrev = i > 0; canNext = i < GIT_QUESTIONS.length - 1;
      onPrevItem = () => { setGitQId(GIT_QUESTIONS[i - 1].id); setGitStepIdx(0); setGitPlaying(false); };
      onNextItem = () => { setGitQId(GIT_QUESTIONS[i + 1].id); setGitStepIdx(0); setGitPlaying(false); };
    } else if (mode === 'jsreact' && jsReactSubMode === 'concepts') {
      const i = JS_REACT_QUESTIONS.findIndex((j) => j.id === jsReactQId);
      canPrev = i > 0; canNext = i < JS_REACT_QUESTIONS.length - 1;
      onPrevItem = () => { setJsReactQId(JS_REACT_QUESTIONS[i - 1].id); setJsReactStepIdx(0); setJsReactPlaying(false); };
      onNextItem = () => { setJsReactQId(JS_REACT_QUESTIONS[i + 1].id); setJsReactStepIdx(0); setJsReactPlaying(false); };
    } else if (mode === 'os') {
      const i = OS_TOPICS.findIndex((o) => o.id === osId);
      canPrev = i > 0; canNext = i < OS_TOPICS.length - 1;
      onPrevItem = () => setOsId(OS_TOPICS[i - 1].id);
      onNextItem = () => setOsId(OS_TOPICS[i + 1].id);
    } else if (mode === 'dbms') {
      const i = DBMS_TOPICS.findIndex((d) => d.id === dbmsId);
      canPrev = i > 0; canNext = i < DBMS_TOPICS.length - 1;
      onPrevItem = () => setDbmsId(DBMS_TOPICS[i - 1].id);
      onNextItem = () => setDbmsId(DBMS_TOPICS[i + 1].id);
    } else if (mode === 'security') {
      const i = SECURITY_TOPICS.findIndex((s) => s.id === securityId);
      canPrev = i > 0; canNext = i < SECURITY_TOPICS.length - 1;
      onPrevItem = () => setSecurityId(SECURITY_TOPICS[i - 1].id);
      onNextItem = () => setSecurityId(SECURITY_TOPICS[i + 1].id);
    } else if (mode === 'qa') {
      const i = QA_TOPICS.findIndex((q) => q.id === qaId);
      canPrev = i > 0; canNext = i < QA_TOPICS.length - 1;
      onPrevItem = () => setQaId(QA_TOPICS[i - 1].id);
      onNextItem = () => setQaId(QA_TOPICS[i + 1].id);
    } else if (mode === 'verbal') {
      const i = VERBAL_TOPICS.findIndex((v) => v.id === verbalId);
      canPrev = i > 0; canNext = i < VERBAL_TOPICS.length - 1;
      onPrevItem = () => setVerbalId(VERBAL_TOPICS[i - 1].id);
      onNextItem = () => setVerbalId(VERBAL_TOPICS[i + 1].id);
    } else if (mode === 'aptitude') {
      const i = APTITUDE_TOPICS.findIndex((a) => a.id === aptitudeId);
      canPrev = i > 0; canNext = i < APTITUDE_TOPICS.length - 1;
      onPrevItem = () => setAptitudeId(APTITUDE_TOPICS[i - 1].id);
      onNextItem = () => setAptitudeId(APTITUDE_TOPICS[i + 1].id);
    } else if (mode === 'dataqa') {
      const i = DATA_QA_TOPICS.findIndex((d) => d.id === dataQaId);
      canPrev = i > 0; canNext = i < DATA_QA_TOPICS.length - 1;
      onPrevItem = () => setDataQaId(DATA_QA_TOPICS[i - 1].id);
      onNextItem = () => setDataQaId(DATA_QA_TOPICS[i + 1].id);
    } else if (mode === 'interview') {
      const i = INTERVIEW_TOPICS.findIndex((t) => t.id === interviewId);
      canPrev = i > 0; canNext = i < INTERVIEW_TOPICS.length - 1;
      onPrevItem = () => setInterviewId(INTERVIEW_TOPICS[i - 1].id);
      onNextItem = () => setInterviewId(INTERVIEW_TOPICS[i + 1].id);
    } else if (mode === 'python') {
      canPrev = conceptIdx > 0; canNext = conceptIdx < activeConcepts.length - 1;
      onPrevItem = () => setConceptId(activeConcepts[conceptIdx - 1].id);
      onNextItem = () => setConceptId(activeConcepts[conceptIdx + 1].id);
    } else if (mode === 'dsa' && language === 'sql') {
      const i = SQL_QUESTIONS.findIndex((s) => s.id === sqlQId);
      canPrev = i > 0; canNext = i < SQL_QUESTIONS.length - 1;
      onPrevItem = () => { setSqlQId(SQL_QUESTIONS[i - 1].id); setSqlStepIdx(0); setSqlPlaying(false); };
      onNextItem = () => { setSqlQId(SQL_QUESTIONS[i + 1].id); setSqlStepIdx(0); setSqlPlaying(false); };
    } else {
      canPrev = lessonIdx > 0; canNext = lessonIdx < LESSONS.length - 1;
      onPrevItem = () => selectLesson(LESSONS[lessonIdx - 1].id);
      onNextItem = () => selectLesson(LESSONS[lessonIdx + 1].id);
    }

    return { canPrev, canNext, onPrevItem, onNextItem };
  }, [mode, gitQId, jsReactSubMode, jsReactQId, osId, dbmsId, securityId, qaId, verbalId, aptitudeId, dataQaId, interviewId, conceptIdx, activeConcepts, language, sqlQId, lessonIdx, selectLesson]);

  const handlePickRandom = useCallback(() => {
    if (mode === 'git') {
      const r = GIT_QUESTIONS[Math.floor(Math.random() * GIT_QUESTIONS.length)];
      setGitQId(r.id); setGitStepIdx(0); setGitPlaying(false);
    } else if (mode === 'jsreact') {
      if (jsReactSubMode === 'coding') {
        const r = LESSONS[Math.floor(Math.random() * LESSONS.length)];
        selectLesson(r.id);
      } else {
        const r = JS_REACT_QUESTIONS[Math.floor(Math.random() * JS_REACT_QUESTIONS.length)];
        setJsReactQId(r.id); setJsReactStepIdx(0); setJsReactPlaying(false);
      }
    } else if (mode === 'os') {
      const r = OS_TOPICS[Math.floor(Math.random() * OS_TOPICS.length)];
      setOsId(r.id);
    } else if (mode === 'dbms') {
      const r = DBMS_TOPICS[Math.floor(Math.random() * DBMS_TOPICS.length)];
      setDbmsId(r.id);
    } else if (mode === 'security') {
      const r = SECURITY_TOPICS[Math.floor(Math.random() * SECURITY_TOPICS.length)];
      setSecurityId(r.id);
    } else if (mode === 'qa') {
      const r = QA_TOPICS[Math.floor(Math.random() * QA_TOPICS.length)];
      setQaId(r.id);
    } else if (mode === 'verbal') {
      const r = VERBAL_TOPICS[Math.floor(Math.random() * VERBAL_TOPICS.length)];
      setVerbalId(r.id);
    } else if (mode === 'aptitude') {
      const r = APTITUDE_TOPICS[Math.floor(Math.random() * APTITUDE_TOPICS.length)];
      setAptitudeId(r.id);
    } else if (mode === 'dataqa') {
      const r = DATA_QA_TOPICS[Math.floor(Math.random() * DATA_QA_TOPICS.length)];
      setDataQaId(r.id);
    } else if (mode === 'interview') {
      const r = INTERVIEW_TOPICS[Math.floor(Math.random() * INTERVIEW_TOPICS.length)];
      setInterviewId(r.id);
    } else if (language === 'sql') {
      const r = SQL_QUESTIONS[Math.floor(Math.random() * SQL_QUESTIONS.length)];
      setSqlQId(r.id); setSqlStepIdx(0); setSqlPlaying(false); setMode('dsa');
    } else {
      const r = LESSONS[Math.floor(Math.random() * LESSONS.length)];
      selectLesson(r.id); setMode('dsa');
    }
  }, [mode, jsReactSubMode, language, selectLesson]);
  const prereqs = useMemo(() => getPrerequisitesForLesson(lesson, language), [lesson, language]);
  const javaCode = useMemo(() => getJavaCodeForLesson(lesson), [lesson]);
  const activeTheoryNote = prereqs.theoryNotes.find((t) => t.id === openTheoryId) || null;

  return (
    <div className="studio-shell">
      {/* Top Bar */}
      <header className="topbar">
        {/* Left: Sidebar Toggle + Stack Up Brand */}
        <div className="brand">
          <button
            className="icon-btn-ghost sidebar-toggle-btn"
            onClick={() => setSidebarOpen((o) => !o)}
            title={sidebarOpen ? 'Close menu / sidebar' : 'Open menu / sidebar'}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={sidebarOpen}
          >
            <span className="mobile-only-icon">
              {sidebarOpen ? <X size={17} /> : <Menu size={17} />}
            </span>
            <span className="desktop-only-icon">
              <PanelLeft size={16} />
            </span>
          </button>
          <span className="hidden lg:block h-4 w-px bg-[var(--line)]" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Stack Up logo"
              width={26}
              height={26}
              className="rounded-md flex-none block object-contain"
            />
            <div className="brand-name text-[14.5px] font-bold tracking-tight">Stack Up</div>
          </div>
        </div>

        {/* Center: Mode Switcher (Language Tracks) or Sleek Command Search Bar */}
        {isLanguageTrack ? (
          <nav className="mode-tabs" aria-label="Workspace modes">
            <button
              className={`mode-tab ${mode === 'python' ? 'active' : ''}`}
              onClick={() => {
                setMode('python');
                setSearchQuery('');
              }}
            >
              <Code2 size={14} />
              <span>Concepts</span>
            </button>
            <button
              className={`mode-tab ${mode === 'dsa' ? 'active' : ''}`}
              onClick={() => {
                setMode('dsa');
                setSearchQuery('');
              }}
            >
              <Layers size={14} />
              <span>{language === 'sql' ? 'SQL Lab' : 'DSA Lab'}</span>
            </button>
            <button
              className={`mode-tab ${mode === 'theory' ? 'active' : ''}`}
              onClick={() => setMode('theory')}
            >
              <BookOpen size={14} />
              <span>Theory</span>
            </button>
          </nav>
        ) : (
          <button
            type="button"
            onClick={() => setGlobalSearchOpen(true)}
            title="Search across all tracks (Ctrl+K)"
            className="hidden md:flex flex-1 max-w-xs lg:max-w-sm mx-2 items-center justify-between gap-2 h-8 px-3 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] hover:border-[var(--line-2)] hover:bg-[var(--surface)] text-[var(--muted)] text-[12.5px] cursor-pointer transition-colors"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Search size={13.5} className="text-[var(--muted)] flex-none" />
              <span>Search topics...</span>
            </span>
            <kbd className="text-[10.5px] font-mono px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] leading-none">
              ⌘K
            </kbd>
          </button>
        )}

        {/* Right: Logically Grouped Workspace Controls */}
        <div className="top-nav flex items-center gap-1.5">
          <button
            className={`top-pill search-pill ${!isLanguageTrack ? 'hide-desktop-search' : ''}`}
            onClick={() => setGlobalSearchOpen(true)}
            title="Search across all tracks (Ctrl+K)"
            style={{ cursor: 'pointer', gap: 6, color: 'var(--muted)', whiteSpace: 'nowrap' }}
          >
            <Search size={13.5} style={{ color: 'var(--accent)' }} />
            <span className="hidden sm:inline text-[12.5px]">Search</span>
            <kbd className="hidden md:inline text-[10.5px] font-mono">⌘K</kbd>
          </button>

          {/* Track Selector */}
          <TrackDropdown
            value={isLanguageTrack ? language : mode}
            onChange={(v) => {
              setNotFound(false);
              setSearchQuery('');
              if (v === 'python' || v === 'java' || v === 'sql') {
                setLanguage(v);
                if (!isLanguageTrack) setMode('dsa');
              } else {
                setMode(v as AppMode);
              }
            }}
          />

          {/* Tablet/Desktop Timer, Progress & Segmented Arrows */}
          <div className="hidden md:flex items-center gap-1.5">
            <MockTimerPill onPickRandom={handlePickRandom} />

            <span className="h-4 w-px bg-[var(--line)] mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setDashboardOpen(true)}
              className="top-pill progress-pill cursor-pointer hover:border-[var(--line-2)] transition-colors"
              title={`Progress: ${trackProgress.label} (${trackProgress.pct}%) — click for Progress Dashboard`}
            >
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600 }}>
                {trackProgress.label}
              </span>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${trackProgress.pct}%` }} />
              </div>
            </button>

            <div className="inline-flex items-center h-8 rounded-lg border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
              <button
                type="button"
                className="w-7 h-full grid place-items-center text-[var(--ink-2)] hover:bg-[var(--surface-2)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer border-0 bg-transparent transition-colors"
                disabled={!navArrows.canPrev}
                onClick={navArrows.onPrevItem}
                title="Previous question / topic"
                aria-label="Previous question or topic"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="w-px h-4 bg-[var(--line)]" aria-hidden="true" />
              <button
                type="button"
                className="w-7 h-full grid place-items-center text-[var(--ink-2)] hover:bg-[var(--surface-2)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer border-0 bg-transparent transition-colors"
                disabled={!navArrows.canNext}
                onClick={navArrows.onNextItem}
                title="Next question / topic"
                aria-label="Next question or topic"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <span className="hidden lg:block h-4 w-px bg-[var(--line)] mx-0.5" aria-hidden="true" />

          <button
            className="icon-btn-ghost"
            onClick={() => setGuideOpen(true)}
            title="How Stack Up works"
            aria-label="How Stack Up works"
          >
            <HelpCircle size={15} />
          </button>

          <button
            className="icon-btn-ghost"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            title="Toggle light/dark theme"
            aria-label="Toggle light or dark theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>

        {/* Mobile/Tablet Secondary Utility Bar (< 1024px) */}
        <div className="mobile-utility-bar">
          <MockTimerPill onPickRandom={handlePickRandom} />
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDashboardOpen(true)}
              className="top-pill text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{ fontFamily: 'var(--mono)', height: 30, padding: '0 8px' }}
              title={`Progress: ${trackProgress.label} (${trackProgress.pct}%) — click for Progress Dashboard`}
            >
              {trackProgress.label}
            </button>
            <button
              className="icon-btn"
              style={{ width: 30, height: 30 }}
              disabled={!navArrows.canPrev}
              onClick={navArrows.onPrevItem}
              title="Previous question / topic"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              className="icon-btn"
              style={{ width: 30, height: 30 }}
              disabled={!navArrows.canNext}
              onClick={navArrows.onNextItem}
              title="Next question / topic"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="workspace-body">
        {sidebarOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* Persistent Sidebar for all modes */}
        <aside
          className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}
          style={{ width: sidebarWidth }}
        >
          <div className="mobile-drawer-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
              <img src="/logo.png" alt="Stack Up" width={22} height={22} style={{ borderRadius: 5 }} />
              <span>Curriculum &amp; Topics</span>
            </div>
            <button
              className="icon-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation menu"
              title="Close menu"
            >
              <X size={16} />
            </button>
          </div>
          <input
            className="drawer-search"
            type="text"
            placeholder={
              mode === 'dsa'
                ? language === 'sql'
                  ? `Search ${SQL_QUESTIONS.length} SQL questions...`
                  : `Search ${LESSONS.length} DSA questions...`
                : mode === 'theory'
                  ? 'Search theory & patterns...'
                  : mode === 'jsreact'
                    ? 'Search JS/TS & React topics...'
                    : mode === 'interview'
                      ? 'Search System Design, CN, OS, Behavioral...'
                      : mode === 'dataqa'
                        ? 'Search DS, ML & QA topics...'
                        : mode === 'os'
                          ? 'Search OS & classic coding...'
                          : mode === 'dbms'
                            ? 'Search DBMS topics...'
                            : mode === 'security'
                              ? 'Search IT Security topics...'
                              : mode === 'qa'
                                ? 'Search Software QA topics...'
                                : mode === 'verbal'
                                  ? 'Search Verbal Ability topics...'
                                  : mode === 'aptitude'
                                  ? 'Search Aptitude tricks & formulas...'
                                  : mode === 'git'
                                    ? 'Search 50 Git questions...'
                                    : language === 'java'
                                      ? 'Search Java concepts...'
                                      : language === 'sql'
                                        ? 'Search SQL concepts...'
                                        : 'Search Python concepts...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="flex items-center gap-1.5 mb-2">
            <button
              type="button"
              onClick={() => setSavedOnly(false)}
              className={`flex-1 py-1 px-2 rounded-md text-[11px] font-semibold border cursor-pointer transition-colors ${!savedOnly
                ? 'bg-[var(--accent-soft)] border-[var(--a-side)] text-[var(--a-ink)]'
                : 'bg-[var(--surface-2)] border-[var(--line)] text-[var(--muted)]'
                }`}
            >
              All Topics
            </button>
            <button
              type="button"
              onClick={() => setSavedOnly(true)}
              className={`flex-1 py-1 px-2 rounded-md text-[11px] font-semibold border cursor-pointer inline-flex items-center justify-center gap-1 transition-colors ${savedOnly
                ? 'bg-[var(--c-soft)] border-[var(--c)] text-[var(--c-ink)]'
                : 'bg-[var(--surface-2)] border-[var(--line)] text-[var(--muted)]'
                }`}
            >
              <Bookmark size={11} fill={savedOnly ? 'currentColor' : 'none'} />
              <span>Saved ({bookmarks.size})</span>
            </button>
          </div>

          <div
            className="chapters"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('li button')) {
                closeMobileSidebar();
              }
            }}
          >
            {mode === 'dsa' && language === 'sql'
              ? Array.from(new Set(SQL_QUESTIONS.map((s) => s.part))).map((partName) => {
                const items = SQL_QUESTIONS.filter(
                  (s) =>
                    s.part === partName &&
                    (!savedOnly || bookmarks.has(`sql:${s.id}`)) &&
                    (!searchQuery.trim() ||
                      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      s.concept.toLowerCase().includes(searchQuery.toLowerCase()))
                );
                if (items.length === 0) return null;
                return (
                  <div key={partName} className="chap open" style={{ marginBottom: 6 }}>
                    <div className="day-label" style={{ paddingLeft: 6 }}>
                      {partName}
                    </div>
                    <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                      {items.map((s) => (
                        <li key={s.id}>
                          <button
                            className={s.id === activeSqlQ.id ? 'on' : ''}
                            onClick={() => {
                              setSqlQId(s.id);
                              setSqlStepIdx(0);
                              setSqlPlaying(false);
                            }}
                          >
                            <Code2
                              size={13}
                              style={{
                                flex: 'none',
                                color: s.id === activeSqlQ.id ? 'var(--accent)' : 'var(--muted)',
                              }}
                            />
                            <span
                              style={{
                                flex: 1,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {s.id}. {cleanTitle(s.title)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })
              : mode === 'dsa' || (mode === 'jsreact' && jsReactSubMode === 'coding')
                ? weeks.map((w) => {
                  const isOpen = searchQuery.trim().length > 0 || !!openWeeks[w.week];
                  const totalInWeek = Array.from(w.days.values()).reduce(
                    (acc, d) => acc + d.items.length,
                    0
                  );
                  const solvedInWeek = Array.from(w.days.values()).reduce(
                    (acc, d) => acc + d.items.filter((i) => solvedIds.has(i.id)).length,
                    0
                  );

                  return (
                    <div key={w.week} className={`chap ${isOpen ? 'open' : ''}`}>
                      <button
                        className="chap-btn"
                        onClick={() =>
                          setOpenWeeks((prev) => ({ ...prev, [w.week]: !prev[w.week] }))
                        }
                      >
                        <ChevronRight className="chev" size={14} />
                        {isOpen ? (
                          <FolderOpen size={15} style={{ color: 'var(--accent)' }} />
                        ) : (
                          <Folder size={15} style={{ color: 'var(--muted)' }} />
                        )}
                        <span>
                          {(language === 'java' || mode === 'jsreact')
                            ? w.title.replace(/\s*\(Days.*\)/, '').replace('Python Lists', 'Arrays & Lists')
                            : w.title.replace(/\s*\(Days.*\)/, '')}
                        </span>
                        <small>
                          {solvedInWeek}/{totalInWeek}
                        </small>
                      </button>
                      <div className="chap-body">
                        <div className="chap-inner">
                          <ul>
                            {Array.from(w.days.values()).map((d) => (
                              <React.Fragment key={d.day}>
                                <li className="day-label">
                                  Day {d.day} · {d.title}
                                </li>
                                {d.items.map((item) => {
                                  const active = item.id === lesson.id;
                                  const solved = solvedIds.has(item.id);
                                  return (
                                    <li key={item.id}>
                                      <button
                                        className={active ? 'on' : ''}
                                        onClick={() => selectLesson(item.id)}
                                      >
                                        {solved ? (
                                          <CheckCircle2
                                            size={13}
                                            style={{ flex: 'none', color: 'var(--b)' }}
                                          />
                                        ) : (
                                          <Circle
                                            size={13}
                                            style={{
                                              flex: 'none',
                                              color: active ? 'var(--accent)' : 'var(--faint)',
                                            }}
                                          />
                                        )}
                                        <span
                                          style={{
                                            flex: 1,
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {item.title}
                                        </span>
                                      </button>
                                    </li>
                                  );
                                })}
                              </React.Fragment>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })
                : mode === 'python'
                  ? conceptGroups.map((grp) => (
                    <div key={grp.level} className="chap open" style={{ marginBottom: 6 }}>
                      <div className="day-label" style={{ paddingLeft: 6 }}>
                        {grp.level} ({grp.items.length})
                      </div>
                      <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                        {grp.items.map((c) => (
                          <li key={c.id}>
                            <button
                              className={c.id === currentConcept.id ? 'on' : ''}
                              onClick={() => setConceptId(c.id)}
                            >
                              <Code2
                                size={13}
                                style={{
                                  flex: 'none',
                                  color: c.id === currentConcept.id ? 'var(--accent)' : 'var(--muted)',
                                }}
                              />
                              <span
                                style={{
                                  flex: 1,
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {cleanTitle(c.title)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                  : mode === 'os'
                    ? (
                      <div className="chap open" style={{ marginBottom: 6 }}>
                        <div className="day-label" style={{ paddingLeft: 6 }}>
                          Operating Systems &amp; Interview Coding ({OS_TOPICS.length})
                        </div>
                        <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                          {OS_TOPICS.filter(
                            (o) =>
                              (!savedOnly || bookmarks.has(`Operating Systems & Coding:${o.id}`)) &&
                              (!searchQuery.trim() ||
                                o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                o.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                          ).map((o) => (
                            <li key={o.id}>
                              <button
                                className={o.id === osId ? 'on' : ''}
                                onClick={() => setOsId(o.id)}
                              >
                                <Code2
                                  size={13}
                                  style={{
                                    flex: 'none',
                                    color: o.id === osId ? 'var(--accent)' : 'var(--muted)',
                                  }}
                                />
                                <span
                                  style={{
                                    flex: 1,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {o.id}. {cleanTitle(o.title)}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                    : mode === 'dbms'
                      ? Array.from(new Set(DBMS_TOPICS.map((d) => d.category))).map((cat) => {
                        const items = DBMS_TOPICS.filter(
                          (d) =>
                            d.category === cat &&
                            (!savedOnly || bookmarks.has(`dbms:${d.id}`)) &&
                            (!searchQuery.trim() ||
                              d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              d.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                        );
                        if (items.length === 0) return null;
                        return (
                          <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                            <div className="day-label" style={{ paddingLeft: 6 }}>
                              {cat}
                            </div>
                            <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                              {items.map((d) => (
                                <li key={d.id}>
                                  <button
                                    className={d.id === dbmsId ? 'on' : ''}
                                    onClick={() => setDbmsId(d.id)}
                                  >
                                    <HardDrive
                                      size={13}
                                      style={{
                                        flex: 'none',
                                        color: d.id === dbmsId ? 'var(--accent)' : 'var(--muted)',
                                      }}
                                    />
                                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                      {d.id}. {cleanTitle(d.title)}
                                    </span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })
                      : mode === 'security'
                        ? (
                          <>
                            <div style={{ display: 'flex', gap: 4, padding: '0 4px 8px', flexWrap: 'wrap' }}>
                              {([
                                { id: 'all', label: 'All (24)' },
                                { id: 'basic', label: 'Basic' },
                                { id: 'advanced', label: 'Advanced' },
                                { id: 'qa', label: 'Interview Q&A' },
                                { id: 'mcq', label: 'MCQ (100)' },
                                { id: 'scenario', label: 'Scenario (50)' },
                              ] as const).map((tier) => {
                                const active = securityTier === tier.id;
                                return (
                                  <button
                                    key={tier.id}
                                    type="button"
                                    onClick={() => {
                                      setSecurityTier(tier.id);
                                      if (tier.id === 'scenario') {
                                        setSecurityId(24);
                                        setSecurityQaIdx(null);
                                      } else if (tier.id === 'mcq') {
                                        setSecurityId(23);
                                        setSecurityQaIdx(null);
                                      } else if (tier.id === 'qa') {
                                        if (securityId !== 21 && securityId !== 22) setSecurityId(21);
                                      } else if (tier.id === 'basic') {
                                        const cur = SECURITY_TOPICS.find((x) => x.id === securityId);
                                        if (!cur || cur.level !== 'Beginner') {
                                          const first = SECURITY_TOPICS.find((x) => x.level === 'Beginner');
                                          if (first) setSecurityId(first.id);
                                        }
                                      } else if (tier.id === 'advanced') {
                                        const cur = SECURITY_TOPICS.find((x) => x.id === securityId);
                                        if (!cur || cur.level === 'Beginner') {
                                          const first = SECURITY_TOPICS.find((x) => x.level !== 'Beginner');
                                          if (first) setSecurityId(first.id);
                                        }
                                      }
                                    }}
                                    style={{
                                      flex: '1 1 auto',
                                      height: 24,
                                      padding: '0 7px',
                                      borderRadius: 6,
                                      fontSize: 11,
                                      fontWeight: 600,
                                      whiteSpace: 'nowrap',
                                      cursor: 'pointer',
                                      border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                                      background: active ? 'var(--accent-soft)' : 'var(--surface)',
                                      color: active ? 'var(--accent)' : 'var(--muted)',
                                    }}
                                  >
                                    {tier.label}
                                  </button>
                                );
                              })}
                            </div>
                            {Array.from(new Set(SECURITY_TOPICS.map((s) => s.category))).map((cat) => {
                              const items = SECURITY_TOPICS.filter(
                                (s) =>
                                  s.category === cat &&
                                  (securityTier === 'all' ||
                                    (securityTier === 'scenario'
                                      ? s.id === 24
                                      : securityTier === 'mcq'
                                        ? s.id === 23
                                        : securityTier === 'qa'
                                          ? Boolean(s.interviewQA && s.interviewQA.length > 0)
                                          : securityTier === 'basic'
                                            ? s.level === 'Beginner'
                                            : s.level === 'Intermediate' || s.level === 'Advanced')) &&
                                  (!savedOnly || bookmarks.has(`security:${s.id}`)) &&
                                  (!searchQuery.trim() ||
                                    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    s.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                              );
                              if (items.length === 0) return null;
                              return (
                                <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                                  <div className="day-label" style={{ paddingLeft: 6 }}>
                                    {cat}
                                  </div>
                                  <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                    {items.map((s) => (
                                      <li key={s.id}>
                                        <button
                                          className={s.id === securityId ? 'on' : ''}
                                          onClick={() => {
                                            setSecurityId(s.id);
                                            setSecurityQaIdx(null);
                                          }}
                                        >
                                          <ShieldCheck
                                            size={13}
                                            style={{
                                              flex: 'none',
                                              color: s.id === securityId ? 'var(--accent)' : 'var(--muted)',
                                            }}
                                          />
                                          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {s.id}. {cleanTitle(s.title)}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: 9.5,
                                              fontWeight: 700,
                                              flex: 'none',
                                              padding: '1px 5px',
                                              borderRadius: 4,
                                              background: s.level === 'Beginner' ? 'var(--b-soft)' : 'var(--c-soft)',
                                              color: s.level === 'Beginner' ? 'var(--b-ink)' : 'var(--c-ink)',
                                            }}
                                          >
                                            {s.level === 'Beginner' ? 'B' : 'A'}
                                          </span>
                                        </button>
                                        {s.interviewQA && s.interviewQA.length > 0 && (securityTier === 'qa' || s.id === securityId) && (
                                          <ul style={{ marginLeft: 14, paddingLeft: 8, marginTop: 2, marginBottom: 4, borderLeft: '1px solid var(--line)' }}>
                                            {s.interviewQA.map((qa, qIdx) => {
                                              const isActiveQa = s.id === securityId && securityQaIdx === qIdx;
                                              return (
                                                <li key={qIdx}>
                                                  <button
                                                    type="button"
                                                    className={isActiveQa ? 'on' : ''}
                                                    style={{ fontSize: 11.5, padding: '4px 6px' }}
                                                    onClick={() => {
                                                      setSecurityId(s.id);
                                                      setSecurityQaIdx(qIdx);
                                                    }}
                                                    title={qa.q}
                                                  >
                                                    <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', flex: 'none' }}>
                                                      Q{qIdx + 1}
                                                    </span>
                                                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                      {cleanTitle(qa.q)}
                                                    </span>
                                                  </button>
                                                </li>
                                              );
                                            })}
                                          </ul>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </>
                        )
                        : mode === 'qa'
                          ? (
                            <>
                              <div style={{ display: 'flex', gap: 4, padding: '0 4px 8px', flexWrap: 'wrap' }}>
                                {([
                                  { id: 'all', label: 'All (21)' },
                                  { id: 'basic', label: 'Basic' },
                                  { id: 'advanced', label: 'Advanced' },
                                  { id: 'qa', label: 'Interview Q&A' },
                                  { id: 'mcq', label: 'MCQ (50)' },
                                ] as const).map((tier) => {
                                  const active = qaTier === tier.id;
                                  return (
                                    <button
                                      key={tier.id}
                                      type="button"
                                      onClick={() => {
                                        setQaTier(tier.id);
                                        if (tier.id === 'mcq') {
                                          setQaId(21);
                                          setQaSubIdx(null);
                                        } else if (tier.id === 'qa') {
                                          if (qaId !== 19 && qaId !== 20) setQaId(19);
                                        } else if (tier.id === 'basic') {
                                          const cur = QA_TOPICS.find((x) => x.id === qaId);
                                          if (!cur || cur.level !== 'Beginner') {
                                            const first = QA_TOPICS.find((x) => x.level === 'Beginner');
                                            if (first) setQaId(first.id);
                                          }
                                        } else if (tier.id === 'advanced') {
                                          const cur = QA_TOPICS.find((x) => x.id === qaId);
                                          if (!cur || cur.level === 'Beginner') {
                                            const first = QA_TOPICS.find((x) => x.level !== 'Beginner');
                                            if (first) setQaId(first.id);
                                          }
                                        }
                                      }}
                                      style={{
                                        flex: '1 1 auto',
                                        height: 24,
                                        padding: '0 7px',
                                        borderRadius: 6,
                                        fontSize: 11,
                                        fontWeight: 600,
                                        whiteSpace: 'nowrap',
                                        cursor: 'pointer',
                                        border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                                        background: active ? 'var(--accent-soft)' : 'var(--surface)',
                                        color: active ? 'var(--accent)' : 'var(--muted)',
                                      }}
                                    >
                                      {tier.label}
                                    </button>
                                  );
                                })}
                              </div>
                              {Array.from(new Set(QA_TOPICS.map((q) => q.category))).map((cat) => {
                                const items = QA_TOPICS.filter(
                                  (q) =>
                                    q.category === cat &&
                                    (qaTier === 'all' ||
                                      (qaTier === 'mcq'
                                        ? q.id === 21
                                        : qaTier === 'qa'
                                          ? Boolean(q.interviewQA && q.interviewQA.length > 0)
                                          : qaTier === 'basic'
                                            ? q.level === 'Beginner'
                                            : q.level === 'Intermediate' || q.level === 'Advanced')) &&
                                    (!savedOnly || bookmarks.has(`qa:${q.id}`)) &&
                                    (!searchQuery.trim() ||
                                      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                      q.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                                );
                                if (items.length === 0) return null;
                                return (
                                  <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                                    <div className="day-label" style={{ paddingLeft: 6 }}>
                                      {cat}
                                    </div>
                                    <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                      {items.map((q) => (
                                        <li key={q.id}>
                                          <button
                                            className={q.id === qaId ? 'on' : ''}
                                            onClick={() => {
                                              setQaId(q.id);
                                              setQaSubIdx(null);
                                            }}
                                          >
                                            <TestTube2
                                              size={13}
                                              style={{
                                                flex: 'none',
                                                color: q.id === qaId ? 'var(--accent)' : 'var(--muted)',
                                              }}
                                            />
                                            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                              {q.id}. {cleanTitle(q.title)}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: 9.5,
                                                fontWeight: 700,
                                                flex: 'none',
                                                padding: '1px 5px',
                                                borderRadius: 4,
                                                background: q.level === 'Beginner' ? 'var(--b-soft)' : 'var(--c-soft)',
                                                color: q.level === 'Beginner' ? 'var(--b-ink)' : 'var(--c-ink)',
                                              }}
                                            >
                                              {q.level === 'Beginner' ? 'B' : 'A'}
                                            </span>
                                          </button>
                                          {q.interviewQA && q.interviewQA.length > 0 && (qaTier === 'qa' || q.id === qaId) && (
                                            <ul style={{ marginLeft: 14, paddingLeft: 8, marginTop: 2, marginBottom: 4, borderLeft: '1px solid var(--line)' }}>
                                              {q.interviewQA.map((qa, qIdx) => {
                                                const isActiveQa = q.id === qaId && qaSubIdx === qIdx;
                                                return (
                                                  <li key={qIdx}>
                                                    <button
                                                      type="button"
                                                      className={isActiveQa ? 'on' : ''}
                                                      style={{ fontSize: 11.5, padding: '4px 6px' }}
                                                      onClick={() => {
                                                        setQaId(q.id);
                                                        setQaSubIdx(qIdx);
                                                      }}
                                                      title={qa.q}
                                                    >
                                                      <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', flex: 'none' }}>
                                                        Q{qIdx + 1}
                                                      </span>
                                                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                        {cleanTitle(qa.q)}
                                                      </span>
                                                    </button>
                                                  </li>
                                                );
                                              })}
                                            </ul>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })}
                            </>
                          )
                          : mode === 'verbal'
                            ? (
                              <>
                                <div style={{ display: 'flex', gap: 4, padding: '0 4px 8px', flexWrap: 'wrap' }}>
                                  {([
                                    { id: 'all', label: 'All (12)' },
                                    { id: 'basic', label: 'Basic' },
                                    { id: 'advanced', label: 'Tricks+' },
                                    { id: 'mcq', label: 'MCQ (400)' },
                                  ] as const).map((tier) => {
                                    const active = verbalTier === tier.id;
                                    return (
                                      <button
                                        key={tier.id}
                                        type="button"
                                        onClick={() => {
                                          setVerbalTier(tier.id);
                                          if (tier.id === 'mcq') {
                                            setVerbalId(12);
                                          } else if (tier.id === 'basic') {
                                            const cur = VERBAL_TOPICS.find((x) => x.id === verbalId);
                                            if (!cur || cur.level !== 'Beginner') {
                                              const first = VERBAL_TOPICS.find((x) => x.level === 'Beginner');
                                              if (first) setVerbalId(first.id);
                                            }
                                          } else if (tier.id === 'advanced') {
                                            const cur = VERBAL_TOPICS.find((x) => x.id === verbalId);
                                            if (!cur || cur.level === 'Beginner') {
                                              const first = VERBAL_TOPICS.find((x) => x.level !== 'Beginner');
                                              if (first) setVerbalId(first.id);
                                            }
                                          }
                                        }}
                                        style={{
                                          flex: '1 1 auto',
                                          height: 24,
                                          padding: '0 7px',
                                          borderRadius: 6,
                                          fontSize: 11,
                                          fontWeight: 600,
                                          whiteSpace: 'nowrap',
                                          cursor: 'pointer',
                                          border: active ? '1px solid var(--accent)' : '1px solid var(--line)',
                                          background: active ? 'var(--accent-soft)' : 'var(--surface)',
                                          color: active ? 'var(--accent)' : 'var(--muted)',
                                        }}
                                      >
                                        {tier.label}
                                      </button>
                                    );
                                  })}
                                </div>
                                {Array.from(new Set(VERBAL_TOPICS.map((v) => v.category))).map((cat) => {
                                  const items = VERBAL_TOPICS.filter(
                                    (v) =>
                                      v.category === cat &&
                                      (verbalTier === 'all' ||
                                        (verbalTier === 'mcq'
                                          ? v.id === 12
                                          : verbalTier === 'basic'
                                            ? v.level === 'Beginner'
                                            : v.level !== 'Beginner')) &&
                                      (!savedOnly || bookmarks.has(`verbal:${v.id}`)) &&
                                      (!searchQuery.trim() ||
                                        v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        v.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                                  );
                                  if (items.length === 0) return null;
                                  return (
                                    <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                                      <div className="day-label" style={{ paddingLeft: 6 }}>
                                        {cat}
                                      </div>
                                      <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                        {items.map((v) => (
                                          <li key={v.id}>
                                            <button
                                              className={v.id === verbalId ? 'on' : ''}
                                              onClick={() => setVerbalId(v.id)}
                                            >
                                              <Languages
                                                size={13}
                                                style={{
                                                  flex: 'none',
                                                  color: v.id === verbalId ? 'var(--accent)' : 'var(--muted)',
                                                }}
                                              />
                                              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {v.id}. {cleanTitle(v.title)}
                                              </span>
                                            </button>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  );
                                })}
                              </>
                            )
                            : mode === 'aptitude'
                            ? Array.from(new Set(APTITUDE_TOPICS.map((a) => a.category))).map((cat) => {
                              const items = APTITUDE_TOPICS.filter(
                                (a) =>
                                  a.category === cat &&
                                  (!savedOnly || bookmarks.has(`aptitude:${a.id}`)) &&
                                  (!searchQuery.trim() ||
                                    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    a.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                              );
                              if (items.length === 0) return null;
                              return (
                                <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                                  <div className="day-label" style={{ paddingLeft: 6 }}>
                                    {cat}
                                  </div>
                                  <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                    {items.map((a) => (
                                      <li key={a.id}>
                                        <button
                                          className={a.id === aptitudeId ? 'on' : ''}
                                          onClick={() => setAptitudeId(a.id)}
                                        >
                                          <Calculator
                                            size={13}
                                            style={{
                                              flex: 'none',
                                              color: a.id === aptitudeId ? 'var(--accent)' : 'var(--muted)',
                                            }}
                                          />
                                          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {a.id}. {cleanTitle(a.title)}
                                          </span>
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })
                            : mode === 'dataqa'
                              ? (['Data Analysis', 'Data Science & ML', 'Automation Testing'] as const).map((trk) => {
                                const items = DATA_QA_TOPICS.filter(
                                  (d) =>
                                    d.track === trk &&
                                    (!savedOnly || bookmarks.has(`dataqa:${d.id}`)) &&
                                    (!searchQuery.trim() ||
                                      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                      d.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                                );
                                if (items.length === 0) return null;
                                return (
                                  <div key={trk} className="chap open" style={{ marginBottom: 6 }}>
                                    <div className="day-label" style={{ paddingLeft: 6 }}>
                                      {trk} ({items.length})
                                    </div>
                                    <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                      {items.map((d) => (
                                        <li key={d.id}>
                                          <button
                                            className={d.id === dataQaId ? 'on' : ''}
                                            onClick={() => setDataQaId(d.id)}
                                          >
                                            <FlaskConical
                                              size={13}
                                              style={{
                                                flex: 'none',
                                                color: d.id === dataQaId ? 'var(--accent)' : 'var(--muted)',
                                              }}
                                            />
                                            <span
                                              style={{
                                                flex: 1,
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {d.id}. {cleanTitle(d.title)}
                                            </span>
                                          </button>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })
                              : mode === 'interview'
                                ? Array.from(new Set(INTERVIEW_TOPICS.map((t) => t.category))).map((cat) => {
                                  const items = INTERVIEW_TOPICS.filter(
                                    (t) =>
                                      t.category === cat &&
                                      (!savedOnly || bookmarks.has(`interview:${t.id}`)) &&
                                      (!searchQuery.trim() ||
                                        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        t.summary.toLowerCase().includes(searchQuery.toLowerCase()))
                                  ).sort((a, b) => a.id - b.id);
                                  if (items.length === 0) return null;
                                  return (
                                    <div key={cat} className="chap open" style={{ marginBottom: 6 }}>
                                      <div className="day-label" style={{ paddingLeft: 6 }}>
                                        {cat}
                                      </div>
                                      <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                        {items.map((t) => (
                                          <li key={t.id}>
                                            <button
                                              className={t.id === interviewId ? 'on' : ''}
                                              onClick={() => setInterviewId(t.id)}
                                            >
                                              <Briefcase
                                                size={13}
                                                style={{
                                                  flex: 'none',
                                                  color: t.id === interviewId ? 'var(--accent)' : 'var(--muted)',
                                                }}
                                              />
                                              <span
                                                style={{
                                                  flex: 1,
                                                  overflow: 'hidden',
                                                  textOverflow: 'ellipsis',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {t.id}. {cleanTitle(t.title)}
                                              </span>
                                            </button>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  );
                                })
                                : mode === 'jsreact'
                                  ? Array.from(new Set(JS_REACT_QUESTIONS.map((j) => j.part))).map((partName) => {
                                    const items = JS_REACT_QUESTIONS.filter(
                                      (j) =>
                                        j.part === partName &&
                                        (!savedOnly || bookmarks.has(`jsreact:${j.id}`)) &&
                                        (!searchQuery.trim() ||
                                          j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                          j.answer.toLowerCase().includes(searchQuery.toLowerCase()))
                                    );
                                    if (items.length === 0) return null;
                                    return (
                                      <div key={partName} className="chap open" style={{ marginBottom: 6 }}>
                                        <div className="day-label" style={{ paddingLeft: 6 }}>
                                          {partName}
                                        </div>
                                        <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                          {items.map((j) => (
                                            <li key={j.id}>
                                              <button
                                                className={j.id === activeJsReactQ.id ? 'on' : ''}
                                                onClick={() => {
                                                  setJsReactQId(j.id);
                                                  setJsReactStepIdx(0);
                                                  setJsReactPlaying(false);
                                                }}
                                              >
                                                <Code2
                                                  size={13}
                                                  style={{
                                                    flex: 'none',
                                                    color: j.id === activeJsReactQ.id ? 'var(--accent)' : 'var(--muted)',
                                                  }}
                                                />
                                                <span
                                                  style={{
                                                    flex: 1,
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {j.id}. {cleanTitle(j.title)}
                                                </span>
                                              </button>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    );
                                  })
                                  : mode === 'git'
                                    ? Array.from(new Set(GIT_QUESTIONS.map((g) => g.part))).map((partName) => {
                                      const items = GIT_QUESTIONS.filter(
                                        (g) =>
                                          g.part === partName &&
                                          (!savedOnly || bookmarks.has(`git:${g.id}`)) &&
                                          (!searchQuery.trim() ||
                                            g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            g.answer.toLowerCase().includes(searchQuery.toLowerCase()))
                                      );
                                      if (items.length === 0) return null;
                                      return (
                                        <div key={partName} className="chap open" style={{ marginBottom: 6 }}>
                                          <div className="day-label" style={{ paddingLeft: 6 }}>
                                            {partName}
                                          </div>
                                          <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                            {items.map((g) => (
                                              <li key={g.id}>
                                                <button
                                                  className={g.id === activeGitQ.id ? 'on' : ''}
                                                  onClick={() => {
                                                    setGitQId(g.id);
                                                    setGitStepIdx(0);
                                                    setGitPlaying(false);
                                                  }}
                                                >
                                                  <GitBranch
                                                    size={13}
                                                    style={{
                                                      flex: 'none',
                                                      color: g.id === activeGitQ.id ? 'var(--accent)' : 'var(--muted)',
                                                    }}
                                                  />
                                                  <span
                                                    style={{
                                                      flex: 1,
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                    }}
                                                  >
                                                    {g.id}. {cleanTitle(g.title)}
                                                  </span>
                                                </button>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      );
                                    })
                                    : language === 'sql' ? (
                                      <div className="chap open" style={{ marginBottom: 8 }}>
                                        <div className="day-label" style={{ paddingLeft: 6 }}>
                                          SQL Theory ({SQL_THEORY.length})
                                        </div>
                                        <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                          {SQL_THEORY.filter(
                                            (t) =>
                                              !searchQuery.trim() ||
                                              t.question.toLowerCase().includes(searchQuery.toLowerCase())
                                          ).map((t) => (
                                            <li key={t.id}>
                                              <button
                                                className={selectedTheoryId === t.id ? 'on' : ''}
                                                onClick={() => {
                                                  setTheoryTab('theory');
                                                  setSelectedTheoryId(t.id);
                                                }}
                                              >
                                                <BookOpen size={13} style={{ flex: 'none', color: 'var(--accent)' }} />
                                                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                  {t.id - 200}. {cleanTitle(t.question)}
                                                </span>
                                              </button>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ) : (
                                      <>
                                        {language === 'java' && (
                                          <div className="chap open" style={{ marginBottom: 8 }}>
                                            <div className="day-label" style={{ paddingLeft: 6 }}>
                                              Java &amp; OOP Theory ({JAVA_OOP_THEORY.length})
                                            </div>
                                            <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                              {JAVA_OOP_THEORY.filter(
                                                (t) =>
                                                  !searchQuery.trim() ||
                                                  t.question.toLowerCase().includes(searchQuery.toLowerCase())
                                              ).map((t) => (
                                                <li key={t.id}>
                                                  <button
                                                    className={theoryTab === 'theory' && selectedTheoryId === t.id ? 'on' : ''}
                                                    onClick={() => {
                                                      setTheoryTab('theory');
                                                      setSelectedTheoryId(t.id);
                                                    }}
                                                  >
                                                    <BookOpen size={13} style={{ flex: 'none', color: 'var(--accent)' }} />
                                                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                      {t.id - 100}. {cleanTitle(t.question)}
                                                    </span>
                                                  </button>
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}

                                        <div className="chap open" style={{ marginBottom: 8 }}>
                                          <div className="day-label" style={{ paddingLeft: 6 }}>
                                            Core &amp; DSA Theory ({ALL_THEORY_QA.length})
                                          </div>
                                          <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                            {ALL_THEORY_QA.filter(
                                              (t) =>
                                                !searchQuery.trim() ||
                                                t.question.toLowerCase().includes(searchQuery.toLowerCase())
                                            ).map((t) => (
                                              <li key={t.id}>
                                                <button
                                                  className={theoryTab === 'theory' && selectedTheoryId === t.id ? 'on' : ''}
                                                  onClick={() => {
                                                    setTheoryTab('theory');
                                                    setSelectedTheoryId(t.id);
                                                  }}
                                                >
                                                  <BookOpen size={13} style={{ flex: 'none', color: 'var(--muted)' }} />
                                                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {t.id}. {cleanTitle(t.question)}
                                                  </span>
                                                </button>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>

                                        <div className="chap open">
                                          <div className="day-label" style={{ paddingLeft: 6 }}>
                                            Practical Patterns ({PRACTICAL_SOLUTIONS.length})
                                          </div>
                                          <ul style={{ marginLeft: 6, paddingLeft: 6 }}>
                                            {PRACTICAL_SOLUTIONS.filter(
                                              (p) =>
                                                !searchQuery.trim() ||
                                                p.title.toLowerCase().includes(searchQuery.toLowerCase())
                                            ).map((p) => (
                                              <li key={p.id}>
                                                <button
                                                  className={theoryTab === 'practical' && selectedPracticalId === p.id ? 'on' : ''}
                                                  onClick={() => {
                                                    setTheoryTab('practical');
                                                    setSelectedPracticalId(p.id);
                                                  }}
                                                >
                                                  <Code2 size={13} style={{ flex: 'none', color: 'var(--muted)' }} />
                                                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {p.id}. {cleanTitle(p.title)}
                                                  </span>
                                                </button>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </>
                                    )}
            {savedOnly && (
              <div style={{ padding: '8px 10px', fontSize: 11.5, color: 'var(--muted)', textAlign: 'center' }}>
                Showing saved items ({bookmarks.size} total across tracks). Click <strong>Save</strong> on any topic to pin it here.
              </div>
            )}
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className={`resizer-col ${draggingPane === 'left' ? 'dragging' : ''}`}
            onMouseDown={(e) => startDrag('left', e)}
            title="Drag to resize sidebar"
          />
        )}

        {/* Active Mode Content */}
        {notFound ? (
          <div className="py-view" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
            <section className="py-pane" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 40, fontWeight: 800, fontFamily: 'var(--mono)', color: 'var(--accent)' }}>404</div>
              <h1 style={{ margin: 0, fontSize: 22 }}>Page or Topic Not Found</h1>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)' }}>
                The path <code>{window.location.pathname}</code> does not match any valid track or topic ID.
              </p>
              <button
                type="button"
                onClick={() => {
                  setNotFound(false);
                  setLanguage('python');
                  setMode('dsa');
                  selectLesson(LESSONS[0].id);
                }}
                className="play-btn"
                style={{ marginTop: 6, padding: '8px 16px' }}
              >
                Go to Home
              </button>
            </section>
          </div>
        ) : (
          <>
            {mode === 'dsa' && language === 'sql' && (
              <div className="dsa-split">
                <main className="center">
                  <div className="canvas">
                    <SqlVisualStage question={activeSqlQ} step={activeSqlStep} />
                  </div>

                  <div className="scrubber">
                    <div className="scrub-controls">
                      <button
                        className="icon-btn"
                        onClick={() => {
                          setSqlPlaying(false);
                          setSqlStepIdx(0);
                        }}
                        title="Reset SQL animation"
                        aria-label="Reset SQL animation"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        className="icon-btn"
                        disabled={sqlStepIdx === 0}
                        onClick={() => {
                          setSqlPlaying(false);
                          setSqlStepIdx((p) => Math.max(0, p - 1));
                        }}
                        title="Previous step"
                        aria-label="Previous step"
                      >
                        <SkipBack size={14} />
                      </button>
                      <button
                        className="play-btn"
                        onClick={() => {
                          if (sqlStepIdx >= activeSqlQ.steps.length - 1) setSqlStepIdx(0);
                          setSqlPlaying((p) => !p);
                        }}
                      >
                        {sqlPlaying ? <Pause size={14} /> : <Play size={14} />}
                        <span>{sqlPlaying ? 'Pause' : 'Play'}</span>
                      </button>
                      <button
                        className="icon-btn"
                        disabled={sqlStepIdx >= activeSqlQ.steps.length - 1}
                        onClick={() => {
                          setSqlPlaying(false);
                          setSqlStepIdx((p) => Math.min(activeSqlQ.steps.length - 1, p + 1));
                        }}
                        title="Next step"
                        aria-label="Next step"
                      >
                        <SkipForward size={14} />
                      </button>
                    </div>

                    <div className="scrub-track">
                      {activeSqlQ.steps.map((_, i) => (
                        <button
                          key={i}
                          className={`step-dot ${i === sqlStepIdx ? 'active' : i < sqlStepIdx ? 'done' : ''
                            }`}
                          onClick={() => {
                            setSqlPlaying(false);
                            setSqlStepIdx(i);
                          }}
                        />
                      ))}
                    </div>

                    <span className="scrub-meta">
                      Step {sqlStepIdx + 1} / {activeSqlQ.steps.length}
                    </span>
                  </div>
                </main>

                <div
                  className={`resizer-col ${draggingPane === 'right' ? 'dragging' : ''}`}
                  onMouseDown={(e) => startDrag('right', e)}
                  title="Drag to resize right panel"
                />

                <aside className="right" style={{ width: rightWidth }}>
                  <section className="card step-card">
                    <div className="step-no">
                      <span>{activeSqlQ.part}</span>
                      <span className="diff-badge diff-easy">Q{activeSqlQ.id} / {SQL_QUESTIONS.length}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                      <h1>{cleanTitle(activeSqlQ.title)}</h1>
                      <div style={{ marginTop: 6, flex: 'none' }}>
                        <AskChatGptButton
                          title={cleanTitle(activeSqlQ.title)}
                          context={activeSqlQ.concept}
                          language="SQL"
                          code={activeSqlQ.sql}
                          compact
                        />
                      </div>
                    </div>

                    {activeSqlQ.concept && (
                      <div className="concept-box">{renderInlineCode(activeSqlQ.concept)}</div>
                    )}

                    <BookmarkNotesBar
                      bookmarked={bookmarks.has(`sql:${activeSqlQ.id}`)}
                      onToggleBookmark={() => toggleBookmark(`sql:${activeSqlQ.id}`)}
                      note={notes[`sql:${activeSqlQ.id}`] || ''}
                      onChangeNote={(val) => updateNote(`sql:${activeSqlQ.id}`, val)}
                    />

                    <div className="narrative-box">
                      <div
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--accent)',
                          marginBottom: 3,
                        }}
                      >
                        Clause: {activeSqlStep.clause}
                      </div>
                      {renderInlineCode(activeSqlStep.narrative)}
                    </div>
                  </section>

                  <SqlCodePanel question={activeSqlQ} />
                </aside>
              </div>
            )}

            {mode === 'dsa' && language !== 'sql' && (
              <div className="dsa-split">
                <main className="center">
                  {/* Two-Option Bar: Visual Demo vs Test Cases Practice */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 14px',
                      borderBottom: '1px solid var(--line)',
                      background: 'var(--surface)',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div className="mode-tabs" style={{ padding: 3 }}>
                      <button
                        className={`mode-tab ${dsaPracticeMode === 'visual' ? 'active' : ''}`}
                        style={{ padding: '4px 10px', fontSize: 12.5 }}
                        onClick={() => setDsaPracticeMode('visual')}
                      >
                        <Eye size={14} /> Visual Demo
                      </button>
                      <button
                        className={`mode-tab ${dsaPracticeMode === 'testcases' ? 'active' : ''}`}
                        style={{ padding: '4px 10px', fontSize: 12.5 }}
                        onClick={() => {
                          setPlaying(false);
                          setDsaPracticeMode('testcases');
                        }}
                      >
                        <FlaskConical size={14} /> Test Cases Practice
                      </button>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>
                      Day {lesson.day} · {lesson.difficulty}
                    </span>
                  </div>

                  <div className="canvas">
                    {dsaPracticeMode === 'visual' ? (
                      <VisualStage lesson={lesson} step={currentStep} />
                    ) : (
                      <TestCasesPanel
                        lesson={lesson}
                        language={language}
                        javaCode={javaCode}
                      />
                    )}
                  </div>

                  {dsaPracticeMode === 'visual' && (
                    <div className="scrubber">
                      <div className="scrub-controls">
                        <button
                          className="icon-btn"
                          onClick={() => {
                            setPlaying(false);
                            setStepIdx(0);
                          }}
                          title="Reset to step 1"
                        >
                          <RotateCcw size={14} />
                        </button>
                        <button
                          className="icon-btn"
                          disabled={stepIdx === 0}
                          onClick={() => {
                            setPlaying(false);
                            setStepIdx((p) => Math.max(0, p - 1));
                          }}
                          title="Previous step (←)"
                        >
                          <SkipBack size={14} />
                        </button>
                        <button
                          className="play-btn"
                          onClick={() => {
                            if (stepIdx >= steps.length - 1) setStepIdx(0);
                            setPlaying((p) => !p);
                          }}
                        >
                          {playing ? <Pause size={14} /> : <Play size={14} />}
                          <span>{playing ? 'Pause' : 'Play'}</span>
                        </button>
                        <button
                          className="icon-btn"
                          disabled={stepIdx >= steps.length - 1}
                          onClick={() => {
                            setPlaying(false);
                            setStepIdx((p) => Math.min(steps.length - 1, p + 1));
                          }}
                          title="Next step (→)"
                        >
                          <SkipForward size={14} />
                        </button>
                      </div>

                      <div className="scrub-track">
                        {steps.map((_, i) => (
                          <button
                            key={i}
                            className={`step-dot ${i === stepIdx ? 'active' : i < stepIdx ? 'done' : ''
                              }`}
                            onClick={() => {
                              setPlaying(false);
                              setStepIdx(i);
                            }}
                            title={`Step ${i + 1}`}
                          />
                        ))}
                      </div>

                      <span className="scrub-meta">
                        Step {stepIdx + 1} / {steps.length}
                      </span>

                      <button className="speed-btn" onClick={cycleSpeed} title="Playback speed">
                        {speed}x
                      </button>
                    </div>
                  )}
                </main>

                <div
                  className={`resizer-col ${draggingPane === 'right' ? 'dragging' : ''}`}
                  onMouseDown={(e) => startDrag('right', e)}
                  title="Drag to resize right panel"
                />

                <aside className="right" style={{ width: rightWidth, gap: 0 }}>
                  <div
                    className="code-pane-wrap"
                    style={{ height: codeHeight, minHeight: 140, display: 'flex', flexDirection: 'column', flex: 'none' }}
                  >
                    <CodePanel
                      code={lesson.code}
                      javaCode={javaCode}
                      language={language}
                      activeLine={currentStep.line}
                      lessonId={lesson.id}
                    />
                  </div>

                  <div
                    className={`resizer-row ${draggingPane === 'code' ? 'dragging' : ''}`}
                    onMouseDown={startDragCode}
                    title="Drag to resize code editor height"
                  />

                  <section className="card step-card">
                    <div className="step-no">
                      <span>
                        WEEK {lesson.week} · DAY {lesson.day}
                      </span>
                      <span className={`diff-badge diff-${lesson.difficulty.toLowerCase()}`}>
                        {lesson.difficulty}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <h1>{lesson.title}</h1>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, flex: 'none' }}>
                        <AskChatGptButton
                          title={lesson.title}
                          context={lesson.concept}
                          language={language === 'java' ? 'Java' : 'Python'}
                          code={language === 'java' ? javaCode : lesson.code}
                          compact
                        />
                        <button
                          className={`solve-btn ${isSolved ? 'solved' : ''}`}
                          onClick={() => toggleSolved(lesson.id)}
                        >
                          {isSolved ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                          <span>{isSolved ? 'Solved' : 'Mark Done'}</span>
                        </button>
                      </div>
                    </div>

                    {lesson.concept && (
                      <div className="concept-box">{renderInlineCode(lesson.concept)}</div>
                    )}

                    <BookmarkNotesBar
                      bookmarked={bookmarks.has(`dsa:${lesson.id}`)}
                      onToggleBookmark={() => toggleBookmark(`dsa:${lesson.id}`)}
                      note={notes[`dsa:${lesson.id}`] || ''}
                      onChangeNote={(val) => updateNote(`dsa:${lesson.id}`, val)}
                    />

                    {/* Prerequisites: Python & Theory Notes */}
                    <div className="prereq-box">
                      <div className="prereq-title">
                        <span>Prerequisites · Learn Needed Concepts</span>
                        <span>Click to view</span>
                      </div>
                      <div className="prereq-chips">
                        {prereqs.pythonConcepts.map((pc) => (
                          <button
                            key={pc.id}
                            className="prereq-chip py"
                            onClick={() => {
                              setConceptId(pc.id);
                              setReturnToDsa(true);
                              setMode('python');
                            }}
                            title={`Open Python guide: ${pc.title}`}
                          >
                            <Code2 size={12} /> {cleanTitle(pc.title.split(':')[0])}
                          </button>
                        ))}
                        {prereqs.theoryNotes.map((tn) => (
                          <button
                            key={tn.id}
                            className={`prereq-chip th ${openTheoryId === tn.id ? 'active' : ''}`}
                            onClick={() =>
                              setOpenTheoryId((cur) => (cur === tn.id ? null : tn.id))
                            }
                            title={`Read theory note: ${tn.question}`}
                          >
                            <BookOpen size={12} /> {tn.question.replace(/^What is (a |an |the )?/i, '').replace(/\?$/, '')}
                          </button>
                        ))}
                      </div>
                      {activeTheoryNote && (
                        <div className="prereq-note">
                          <strong style={{ display: 'block', marginBottom: 3, color: 'var(--ink)' }}>
                            {activeTheoryNote.question}
                          </strong>
                          {renderInlineCode(activeTheoryNote.answer)}
                        </div>
                      )}
                    </div>

                    <div className="narrative-box">
                      <div
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--accent)',
                          marginBottom: 3,
                        }}
                      >
                        Step {stepIdx + 1} · Line {currentStep.line}
                      </div>
                      {renderInlineCode(
                        language === 'java'
                          ? currentStep.narrative
                            .replace(/\bmax_val\b/g, 'maxVal')
                            .replace(/\bmin_val\b/g, 'minVal')
                            .replace(/for i, x in enumerate\(nums\):/g, 'for (int x : nums)')
                            .replace(/len\(nums\)/g, 'nums.length')
                          : currentStep.narrative
                      )}
                    </div>

                    {lesson.hint && (
                      <>
                        <button className="hint-toggle" onClick={() => setHintOpen((o) => !o)}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <Lightbulb size={14} /> {language === 'java' ? 'Java' : 'Python'} Trick / Hint
                          </span>
                          <span>{hintOpen ? 'Hide' : 'Reveal'}</span>
                        </button>
                        {hintOpen && <div className="hint-body">{renderInlineCode(lesson.hint)}</div>}
                      </>
                    )}
                  </section>
                </aside>
              </div>
            )}

            {mode === 'python' && (
              <PythonConceptsView
                concept={currentConcept}
                language={language}
                lessons={LESSONS}
                solvedIds={solvedIds}
                onOpenLesson={(id) => {
                  selectLesson(id);
                  setMode('dsa');
                }}
                hasPrev={conceptIdx > 0}
                hasNext={conceptIdx < activeConcepts.length - 1}
                onPrev={() => setConceptId(activeConcepts[conceptIdx - 1].id)}
                onNext={() => setConceptId(activeConcepts[conceptIdx + 1].id)}
                backToLessonTitle={returnToDsa ? lesson.title : undefined}
                onBackToLesson={
                  returnToDsa
                    ? () => {
                      setReturnToDsa(false);
                      setMode('dsa');
                    }
                    : undefined
                }
                renderInline={renderInlineCode}
              />
            )}

            {mode === 'os' && (() => {
              const idx = Math.max(0, OS_TOPICS.findIndex((o) => o.id === osId));
              const topic = OS_TOPICS[idx] || OS_TOPICS[0];
              return (
                <DataQaView
                  topic={{ ...topic, track: 'Operating Systems & Coding' as any }}
                  hasPrev={idx > 0}
                  hasNext={idx < OS_TOPICS.length - 1}
                  onPrev={() => setOsId(OS_TOPICS[idx - 1].id)}
                  onNext={() => setOsId(OS_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`Operating Systems & Coding:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`Operating Systems & Coding:${topic.id}`)}
                  note={notes[`Operating Systems & Coding:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`Operating Systems & Coding:${topic.id}`, val)}
                />
              );
            })()}

            {mode === 'dbms' && (() => {
              const idx = Math.max(0, DBMS_TOPICS.findIndex((d) => d.id === dbmsId));
              const topic = DBMS_TOPICS[idx] || DBMS_TOPICS[0];
              return (
                <DbmsView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < DBMS_TOPICS.length - 1}
                  onPrev={() => setDbmsId(DBMS_TOPICS[idx - 1].id)}
                  onNext={() => setDbmsId(DBMS_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`dbms:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`dbms:${topic.id}`)}
                  note={notes[`dbms:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`dbms:${topic.id}`, val)}
                />
              );
            })()}

            {mode === 'security' && (() => {
              if (securityId === 23) {
                return <SecurityMcqQuiz key="sec-mcq-100" />;
              }
              if (securityId === 24) {
                return (
                  <SecurityMcqQuiz
                    key="sec-scenario-50"
                    questions={SECURITY_SCENARIO_MCQS}
                    storageKey="LayerUp_sec_scenario_answers_v1"
                    orderStorageKey="LayerUp_sec_scenario_order_v1"
                    sectionLabel="9. Scenario MCQs · 3 Options Per Question"
                    title="50 Scenario-Based IT Security MCQs"
                    description="Real-world workplace scenarios for Round 2 interviews. Pick an option (A / B / C), click See Result on the same row, or view Latest 5 / All Previous / All 50 results."
                  />
                );
              }
              const idx = Math.max(0, SECURITY_TOPICS.findIndex((s) => s.id === securityId));
              const topic = SECURITY_TOPICS[idx] || SECURITY_TOPICS[0];
              return (
                <SecurityView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < SECURITY_TOPICS.length - 1}
                  onPrev={() => setSecurityId(SECURITY_TOPICS[idx - 1].id)}
                  onNext={() => setSecurityId(SECURITY_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`security:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`security:${topic.id}`)}
                  note={notes[`security:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`security:${topic.id}`, val)}
                  selectedQaIdx={securityQaIdx}
                />
              );
            })()}

            {mode === 'qa' && (() => {
              if (qaId === 21) {
                return (
                  <SecurityMcqQuiz
                    key="qa-mcq-50"
                    questions={QA_MCQS}
                    storageKey="LayerUp_qa_mcq_answers_v1"
                    orderStorageKey="LayerUp_qa_mcq_order_v1"
                    sectionLabel="8. Software QA MCQs · 3 Options Per Question"
                    title="50 Software QA & Testing MCQs"
                    description="Test your QA fundamentals, STLC, EP/BVA, bug tracking, API/DB, security QA, and automation skills. Pick A / B / C and check results inline or in checkpoints."
                  />
                );
              }
              const idx = Math.max(0, QA_TOPICS.findIndex((q) => q.id === qaId));
              const topic = QA_TOPICS[idx] || QA_TOPICS[0];
              return (
                <SecurityView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < QA_TOPICS.length - 1}
                  onPrev={() => setQaId(QA_TOPICS[idx - 1].id)}
                  onNext={() => setQaId(QA_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`qa:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`qa:${topic.id}`)}
                  note={notes[`qa:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`qa:${topic.id}`, val)}
                  selectedQaIdx={qaSubIdx}
                  trackLabel="Software QA"
                />
              );
            })()}

            {mode === 'sqlmcq' && <SqlMcqQuiz />}

        {mode === 'verbal' && (() => {
          if (verbalId === 12) {
            return (
              <SecurityMcqQuiz
                key="verbal-mcq-50"
                questions={VERBAL_MCQS}
                storageKey="LayerUp_verbal_mcq_answers_v1"
                orderStorageKey="LayerUp_verbal_mcq_order_v1"
                sectionLabel="4. Verbal Ability MCQs · 3 Options Per Question"
                title="400 Verbal Ability & English MCQs"
                description="Practice 400 curated MCQs covering Synonyms, Antonyms, One-Word Substitutions, Spellings, Idioms, Prepositions, Grammar, Tenses, Voice/Speech, and Para Jumbles. Pick A / B / C and check results inline or in checkpoints."
              />
            );
          }
          const idx = Math.max(0, VERBAL_TOPICS.findIndex((v) => v.id === verbalId));
          const topic = VERBAL_TOPICS[idx] || VERBAL_TOPICS[0];
          return (
            <SecurityView
              topic={topic}
              hasPrev={idx > 0}
              hasNext={idx < VERBAL_TOPICS.length - 1}
              onPrev={() => setVerbalId(VERBAL_TOPICS[idx - 1].id)}
              onNext={() => setVerbalId(VERBAL_TOPICS[idx + 1].id)}
              renderInline={renderInlineCode}
              bookmarked={bookmarks.has(`verbal:${topic.id}`)}
              onToggleBookmark={() => toggleBookmark(`verbal:${topic.id}`)}
              note={notes[`verbal:${topic.id}`] || ''}
              onChangeNote={(val) => updateNote(`verbal:${topic.id}`, val)}
              trackLabel="Verbal Ability"
            />
          );
        })()}

        {mode === 'aptitude' && (() => {
              const idx = Math.max(0, APTITUDE_TOPICS.findIndex((a) => a.id === aptitudeId));
              const topic = APTITUDE_TOPICS[idx] || APTITUDE_TOPICS[0];
              return (
                <AptitudeView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < APTITUDE_TOPICS.length - 1}
                  onPrev={() => setAptitudeId(APTITUDE_TOPICS[idx - 1].id)}
                  onNext={() => setAptitudeId(APTITUDE_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`aptitude:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`aptitude:${topic.id}`)}
                  note={notes[`aptitude:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`aptitude:${topic.id}`, val)}
                />
              );
            })()}

            {mode === 'dataqa' && (() => {
              const idx = Math.max(0, DATA_QA_TOPICS.findIndex((d) => d.id === dataQaId));
              const topic = DATA_QA_TOPICS[idx] || DATA_QA_TOPICS[0];
              return (
                <DataQaView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < DATA_QA_TOPICS.length - 1}
                  onPrev={() => setDataQaId(DATA_QA_TOPICS[idx - 1].id)}
                  onNext={() => setDataQaId(DATA_QA_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`dataqa:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`dataqa:${topic.id}`)}
                  note={notes[`dataqa:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`dataqa:${topic.id}`, val)}
                />
              );
            })()}

            {mode === 'interview' && (() => {
              const idx = Math.max(0, INTERVIEW_TOPICS.findIndex((t) => t.id === interviewId));
              const topic = INTERVIEW_TOPICS[idx] || INTERVIEW_TOPICS[0];
              return (
                <InterviewPrepView
                  topic={topic}
                  hasPrev={idx > 0}
                  hasNext={idx < INTERVIEW_TOPICS.length - 1}
                  onPrev={() => setInterviewId(INTERVIEW_TOPICS[idx - 1].id)}
                  onNext={() => setInterviewId(INTERVIEW_TOPICS[idx + 1].id)}
                  renderInline={renderInlineCode}
                  bookmarked={bookmarks.has(`interview:${topic.id}`)}
                  onToggleBookmark={() => toggleBookmark(`interview:${topic.id}`)}
                  note={notes[`interview:${topic.id}`] || ''}
                  onChangeNote={(val) => updateNote(`interview:${topic.id}`, val)}
                />
              );
            })()}

            {mode === 'jsreact' && (
              <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  className="card"
                  style={{
                    padding: '7px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div className="mode-tabs" style={{ padding: 3 }}>
                    <button
                      className={`mode-tab ${jsReactSubMode === 'concepts' ? 'active' : ''}`}
                      style={{ padding: '4px 10px', fontSize: 12.5 }}
                      onClick={() => setJsReactSubMode('concepts')}
                    >
                      JS &amp; React Concepts ({JS_REACT_QUESTIONS.length})
                    </button>
                    <button
                      className={`mode-tab ${jsReactSubMode === 'coding' ? 'active' : ''}`}
                      style={{ padding: '4px 10px', fontSize: 12.5 }}
                      onClick={() => {
                        setJsReactPlaying(false);
                        setJsReactSubMode('coding');
                      }}
                    >
                      JS Coding Practice ({LESSONS.length})
                    </button>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>
                    {jsReactSubMode === 'concepts' ? 'Animated Concepts' : 'Live In-Browser JS Runner'}
                  </span>
                </div>

                {jsReactSubMode === 'coding' ? (
                  <JsCodingPracticeView
                    lesson={lesson}
                    renderInline={renderInlineCode}
                    bookmarked={bookmarks.has(`jscoding:${lesson.id}`)}
                    onToggleBookmark={() => toggleBookmark(`jscoding:${lesson.id}`)}
                    note={notes[`jscoding:${lesson.id}`] || ''}
                    onChangeNote={(val) => updateNote(`jscoding:${lesson.id}`, val)}
                  />
                ) : (
                  <div className="dsa-split">
                    <main className="center">
                      <div className="canvas">
                        <JsReactVisualStage question={activeJsReactQ} step={activeJsReactStep} />
                      </div>

                      <div className="scrubber">
                        <div className="scrub-controls">
                          <button
                            className="icon-btn"
                            onClick={() => {
                              setJsReactPlaying(false);
                              setJsReactStepIdx(0);
                            }}
                            title="Reset animation"
                          >
                            <RotateCcw size={14} />
                          </button>
                          <button
                            className="icon-btn"
                            disabled={jsReactStepIdx === 0}
                            onClick={() => {
                              setJsReactPlaying(false);
                              setJsReactStepIdx((p) => Math.max(0, p - 1));
                            }}
                            title="Previous step"
                          >
                            <SkipBack size={14} />
                          </button>
                          <button
                            className="play-btn"
                            onClick={() => {
                              if (jsReactStepIdx >= activeJsReactQ.steps.length - 1) setJsReactStepIdx(0);
                              setJsReactPlaying((p) => !p);
                            }}
                          >
                            {jsReactPlaying ? <Pause size={14} /> : <Play size={14} />}
                            <span>{jsReactPlaying ? 'Pause' : 'Play'}</span>
                          </button>
                          <button
                            className="icon-btn"
                            disabled={jsReactStepIdx >= activeJsReactQ.steps.length - 1}
                            onClick={() => {
                              setJsReactPlaying(false);
                              setJsReactStepIdx((p) => Math.min(activeJsReactQ.steps.length - 1, p + 1));
                            }}
                            title="Next step"
                          >
                            <SkipForward size={14} />
                          </button>
                        </div>

                        <div className="scrub-track">
                          {activeJsReactQ.steps.map((_, i) => (
                            <button
                              key={i}
                              className={`step-dot ${i === jsReactStepIdx ? 'active' : i < jsReactStepIdx ? 'done' : ''
                                }`}
                              onClick={() => {
                                setJsReactPlaying(false);
                                setJsReactStepIdx(i);
                              }}
                            />
                          ))}
                        </div>

                        <span className="scrub-meta">
                          Step {jsReactStepIdx + 1} / {activeJsReactQ.steps.length}
                        </span>
                      </div>
                    </main>

                    <div
                      className={`resizer-col ${draggingPane === 'right' ? 'dragging' : ''}`}
                      onMouseDown={(e) => startDrag('right', e)}
                      title="Drag to resize right panel"
                    />

                    <aside className="right" style={{ width: rightWidth }}>
                      <section className="card step-card">
                        <div className="step-no">
                          <span>{activeJsReactQ.part}</span>
                          <span className="diff-badge diff-easy">Q{activeJsReactQ.id} / {JS_REACT_QUESTIONS.length}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                          <h1>{cleanTitle(activeJsReactQ.title)}</h1>
                          <div style={{ marginTop: 6, flex: 'none' }}>
                            <AskChatGptButton
                              title={cleanTitle(activeJsReactQ.title)}
                              context={activeJsReactQ.answer}
                              language={activeJsReactQ.track}
                              code={activeJsReactQ.code}
                              compact
                            />
                          </div>
                        </div>

                        <div className="concept-box" style={{ whiteSpace: 'pre-line' }}>
                          {renderInlineCode(activeJsReactQ.answer)}
                        </div>

                        <BookmarkNotesBar
                          bookmarked={bookmarks.has(`jsreact:${activeJsReactQ.id}`)}
                          onToggleBookmark={() => toggleBookmark(`jsreact:${activeJsReactQ.id}`)}
                          note={notes[`jsreact:${activeJsReactQ.id}`] || ''}
                          onChangeNote={(val) => updateNote(`jsreact:${activeJsReactQ.id}`, val)}
                        />

                        <div className="narrative-box">
                          <div
                            style={{
                              fontSize: 10.5,
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                              color: 'var(--accent)',
                              marginBottom: 3,
                            }}
                          >
                            Animation Step {jsReactStepIdx + 1}
                          </div>
                          {renderInlineCode(activeJsReactStep.narrative)}
                        </div>
                      </section>

                      <div className="card code-card" style={{ minHeight: 160 }}>
                        <div className="card-head">
                          <span style={{ fontSize: 12.5, fontWeight: 700 }}>
                            {activeJsReactQ.track} Example
                          </span>
                        </div>
                        <div className="code" style={{ padding: '12px 14px', whiteSpace: 'pre-wrap' }}>
                          {activeJsReactQ.code}
                        </div>
                        {activeJsReactStep.output && activeJsReactStep.output.length > 0 && (
                          <div
                            style={{
                              padding: '8px 14px',
                              borderTop: '1px solid var(--code-line)',
                              background: 'var(--code-bg)',
                              color: '#34d399',
                              fontFamily: 'var(--mono)',
                              fontSize: 12,
                            }}
                          >
                            <strong>Output:</strong> {activeJsReactStep.output.join(' | ')}
                          </div>
                        )}
                      </div>
                    </aside>
                  </div>
                )}
              </div>
            )}

            {mode === 'git' && (
              <div className="dsa-split">
                <main className="center">
                  <div className="canvas">
                    <GitVisualStage question={activeGitQ} step={activeGitStep} />
                  </div>

                  <div className="scrubber">
                    <div className="scrub-controls">
                      <button
                        className="icon-btn"
                        onClick={() => {
                          setGitPlaying(false);
                          setGitStepIdx(0);
                        }}
                        title="Reset animation"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        className="icon-btn"
                        disabled={gitStepIdx === 0}
                        onClick={() => {
                          setGitPlaying(false);
                          setGitStepIdx((p) => Math.max(0, p - 1));
                        }}
                        title="Previous step"
                      >
                        <SkipBack size={14} />
                      </button>
                      <button
                        className="play-btn"
                        onClick={() => {
                          if (gitStepIdx >= activeGitQ.steps.length - 1) setGitStepIdx(0);
                          setGitPlaying((p) => !p);
                        }}
                      >
                        {gitPlaying ? <Pause size={14} /> : <Play size={14} />}
                        <span>{gitPlaying ? 'Pause' : 'Play'}</span>
                      </button>
                      <button
                        className="icon-btn"
                        disabled={gitStepIdx >= activeGitQ.steps.length - 1}
                        onClick={() => {
                          setGitPlaying(false);
                          setGitStepIdx((p) => Math.min(activeGitQ.steps.length - 1, p + 1));
                        }}
                        title="Next step"
                      >
                        <SkipForward size={14} />
                      </button>
                    </div>

                    <div className="scrub-track">
                      {activeGitQ.steps.map((_, i) => (
                        <button
                          key={i}
                          className={`step-dot ${i === gitStepIdx ? 'active' : i < gitStepIdx ? 'done' : ''
                            }`}
                          onClick={() => {
                            setGitPlaying(false);
                            setGitStepIdx(i);
                          }}
                        />
                      ))}
                    </div>

                    <span className="scrub-meta">
                      Step {gitStepIdx + 1} / {activeGitQ.steps.length}
                    </span>
                  </div>
                </main>

                <div
                  className={`resizer-col ${draggingPane === 'right' ? 'dragging' : ''}`}
                  onMouseDown={(e) => startDrag('right', e)}
                  title="Drag to resize right panel"
                />

                <aside className="right" style={{ width: rightWidth }}>
                  <section className="card step-card">
                    <div className="step-no">
                      <span>{activeGitQ.part}</span>
                      <span className="diff-badge diff-easy">Q{activeGitQ.id} / 50</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                      <h1>{cleanTitle(activeGitQ.title)}</h1>
                      <div style={{ marginTop: 6, flex: 'none' }}>
                        <AskChatGptButton
                          title={cleanTitle(activeGitQ.title)}
                          context={activeGitQ.answer}
                          language="Git & GitHub"
                          code={activeGitStep.cmd}
                          compact
                        />
                      </div>
                    </div>

                    <div className="concept-box" style={{ whiteSpace: 'pre-line' }}>
                      {renderInlineCode(activeGitQ.answer)}
                    </div>

                    <BookmarkNotesBar
                      bookmarked={bookmarks.has(`git:${activeGitQ.id}`)}
                      onToggleBookmark={() => toggleBookmark(`git:${activeGitQ.id}`)}
                      note={notes[`git:${activeGitQ.id}`] || ''}
                      onChangeNote={(val) => updateNote(`git:${activeGitQ.id}`, val)}
                    />

                    <div className="narrative-box">
                      <div
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--accent)',
                          marginBottom: 3,
                        }}
                      >
                        Animation Step {gitStepIdx + 1}
                      </div>
                      {renderInlineCode(activeGitStep.narrative)}
                    </div>
                  </section>

                  <div className="card code-card" style={{ minHeight: 160 }}>
                    <div className="card-head">
                      <span style={{ fontSize: 12.5, fontWeight: 700 }}>Git Commands Trace</span>
                    </div>
                    <div className="code">
                      {activeGitQ.steps.map((st, idx) => (
                        <div
                          key={idx}
                          className={`code-line ${idx === gitStepIdx ? 'hl' : ''}`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            setGitPlaying(false);
                            setGitStepIdx(idx);
                          }}
                        >
                          <span className="cnum">$</span>
                          <span style={{ whiteSpace: 'pre' }}>{st.cmd}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            )}

            {mode === 'theory' && (() => {
              const theoryList =
                language === 'sql'
                  ? SQL_THEORY
                  : language === 'java'
                    ? [...JAVA_OOP_THEORY, ...ALL_THEORY_QA]
                    : ALL_THEORY_QA;
              const tIdx = Math.max(0, theoryList.findIndex((t) => t.id === selectedTheoryId));
              const pIdx = Math.max(0, PRACTICAL_SOLUTIONS.findIndex((p) => p.id === selectedPracticalId));
              return (
                <TheoryView
                  selectedKind={language === 'sql' ? 'theory' : theoryTab}
                  theoryItem={theoryList[tIdx] || theoryList[0]}
                  practicalItem={PRACTICAL_SOLUTIONS[pIdx] || PRACTICAL_SOLUTIONS[0]}
                  language={language}
                  lessons={LESSONS}
                  solvedIds={solvedIds}
                  onOpenLesson={(id) => {
                    selectLesson(id);
                    setMode('dsa');
                  }}
                  onOpenSqlQuestion={(sqlId) => {
                    setSqlQId(sqlId);
                    setSqlStepIdx(0);
                    setSqlPlaying(false);
                    setMode('dsa');
                  }}
                  hasPrev={theoryTab === 'theory' ? tIdx > 0 : pIdx > 0}
                  hasNext={
                    theoryTab === 'theory'
                      ? tIdx < theoryList.length - 1
                      : pIdx < PRACTICAL_SOLUTIONS.length - 1
                  }
                  onPrev={() => {
                    if (theoryTab === 'theory' && tIdx > 0) setSelectedTheoryId(theoryList[tIdx - 1].id);
                    else if (pIdx > 0) setSelectedPracticalId(PRACTICAL_SOLUTIONS[pIdx - 1].id);
                  }}
                  onNext={() => {
                    if (theoryTab === 'theory' && tIdx < theoryList.length - 1)
                      setSelectedTheoryId(theoryList[tIdx + 1].id);
                    else if (pIdx < PRACTICAL_SOLUTIONS.length - 1)
                      setSelectedPracticalId(PRACTICAL_SOLUTIONS[pIdx + 1].id);
                  }}
                  renderInline={renderInlineCode}
                />
              );
            })()}
          </>
        )}
      </div>

      <GlobalSearchModal
        open={globalSearchOpen}
        onClose={() => setGlobalSearchOpen(false)}
        onJumpDsa={(id) => {
          setNotFound(false);
          if (language === 'sql') setLanguage('python');
          selectLesson(id);
          setMode('dsa');
        }}
        onJumpConcept={(lang, id) => {
          setNotFound(false);
          setLanguage(lang);
          setConceptId(id);
          setMode('python');
        }}
        onJumpSql={(id) => {
          setNotFound(false);
          setLanguage('sql');
          setSqlQId(id);
          setSqlStepIdx(0);
          setSqlPlaying(false);
          setMode('dsa');
        }}
        onJumpGit={(id) => {
          setNotFound(false);
          setGitQId(id);
          setGitStepIdx(0);
          setGitPlaying(false);
          setMode('git');
        }}
        onJumpJsReact={(id) => {
          setNotFound(false);
          setJsReactQId(id);
          setJsReactStepIdx(0);
          setJsReactPlaying(false);
          setJsReactSubMode('concepts');
          setMode('jsreact');
        }}
        onJumpOs={(id) => {
          setNotFound(false);
          setOsId(id);
          setMode('os');
        }}
        onJumpDsQa={(id) => {
          setNotFound(false);
          setDataQaId(id);
          setMode('dataqa');
        }}
        onJumpInterview={(id) => {
          setNotFound(false);
          setInterviewId(id);
          setMode('interview');
        }}
        onJumpDbms={(id) => {
          setNotFound(false);
          setDbmsId(id);
          setMode('dbms');
        }}
        onJumpAptitude={(id) => {
          setNotFound(false);
          setAptitudeId(id);
          setMode('aptitude');
        }}
        onJumpSecurity={(id) => {
          setNotFound(false);
          setSecurityId(id);
          setMode('security');
        }}
        onJumpQa={(id) => {
          setNotFound(false);
          setQaId(id);
          setMode('qa');
        }}
        onJumpVerbal={(id) => {
          setNotFound(false);
          setVerbalId(id);
          setMode('verbal');
        }}
        onJumpTheory={(lang, id) => {
          setNotFound(false);
          setLanguage(lang);
          setTheoryTab('theory');
          setSelectedTheoryId(id);
          setMode('theory');
        }}
      />

      <WelcomeGuideModal
        open={guideOpen}
        onClose={closeGuide}
        onSelectTrack={(v) => {
          setSearchQuery('');
          if (v === 'python' || v === 'java' || v === 'sql') {
            setLanguage(v);
            setMode('python');
          } else {
            setMode(v as AppMode);
          }
        }}
      />
      <ProgressDashboardModal
        open={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        lessons={LESSONS}
        solvedIds={solvedIds}
        bookmarksCount={bookmarks.size}
        notesCount={Object.keys(notes).length}
        streakCount={streak.count}
        activeTrackName={trackProgress.name}
        activeTrackDone={trackProgress.done}
        activeTrackTotal={trackProgress.total}
        onJumpNextUnsolved={handleJumpNextUnsolved}
        onExportProgress={handleExportProgress}
        onImportProgress={handleImportProgress}
      />
      <Analytics />
    </div>
  );
}
