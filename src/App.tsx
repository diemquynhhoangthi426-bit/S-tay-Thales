import { useEffect, useState, useCallback } from 'react';
import {
  Compass,
  Ruler,
  Scale,
  Triangle,
  GitCompareArrows,
  Landmark,
  ClipboardCheck,
  Award,
  Home,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Maximize2,
  Minimize2,
  RotateCcw,
  CheckCircle2,
  Circle,
  Clock,
} from 'lucide-react';
import { AppProgressState, QuizAttempt, SectionId, SECTIONS, SectionStatus, StudentProfile } from './types';
import {
  clearState,
  computeProgressPercent,
  createInitialState,
  getNextSectionId,
  getPrevSectionId,
  loadState,
  saveState,
} from './utils/storage';
import { HomeView } from './components/sections/HomeView';
import { WarmupSection } from './components/sections/WarmupSection';
import { Lesson1Ratio } from './components/sections/Lesson1Ratio';
import { Lesson2Proportional } from './components/sections/Lesson2Proportional';
import { Lesson3Thales } from './components/sections/Lesson3Thales';
import { Lesson4Converse } from './components/sections/Lesson4Converse';
import { ApplicationsSection } from './components/sections/ApplicationsSection';
import { QuizSection } from './components/sections/QuizSection';
import { SummarySection } from './components/sections/SummarySection';
import { ConfirmModal } from './components/common/ConfirmModal';
import { fireCelebrationConfetti } from './utils/celebration';

const SECTION_ICONS: Record<SectionId, React.ComponentType<{ className?: string }>> = {
  warmup: Compass,
  ratio: Ruler,
  proportional: Scale,
  thales: Triangle,
  converse: GitCompareArrows,
  applications: Landmark,
  quiz: ClipboardCheck,
  summary: Award,
};

const SECTION_COLORS: Record<
  SectionId,
  { iconBg: string; activeBg: string; activeBorder: string; text: string; banner: string; iconText: string }
> = {
  warmup: {
    iconBg: 'bg-sky-500 text-white',
    activeBg: 'bg-gradient-to-r from-sky-50 to-cyan-50',
    activeBorder: 'border-sky-300',
    text: 'text-sky-900',
    banner: 'from-sky-500 via-cyan-500 to-blue-500',
    iconText: 'text-sky-600',
  },
  ratio: {
    iconBg: 'bg-blue-600 text-white',
    activeBg: 'bg-gradient-to-r from-blue-50 to-indigo-50',
    activeBorder: 'border-blue-300',
    text: 'text-blue-900',
    banner: 'from-blue-600 via-indigo-600 to-sky-500',
    iconText: 'text-blue-600',
  },
  proportional: {
    iconBg: 'bg-violet-600 text-white',
    activeBg: 'bg-gradient-to-r from-violet-50 to-fuchsia-50',
    activeBorder: 'border-violet-300',
    text: 'text-violet-900',
    banner: 'from-violet-600 via-purple-600 to-fuchsia-500',
    iconText: 'text-violet-600',
  },
  thales: {
    iconBg: 'bg-indigo-600 text-white',
    activeBg: 'bg-gradient-to-r from-indigo-50 to-sky-50',
    activeBorder: 'border-indigo-300',
    text: 'text-indigo-900',
    banner: 'from-indigo-600 via-blue-600 to-violet-600',
    iconText: 'text-indigo-600',
  },
  converse: {
    iconBg: 'bg-emerald-600 text-white',
    activeBg: 'bg-gradient-to-r from-emerald-50 to-teal-50',
    activeBorder: 'border-emerald-300',
    text: 'text-emerald-900',
    banner: 'from-emerald-500 via-teal-500 to-cyan-600',
    iconText: 'text-emerald-600',
  },
  applications: {
    iconBg: 'bg-amber-500 text-white',
    activeBg: 'bg-gradient-to-r from-amber-50 to-orange-50',
    activeBorder: 'border-amber-300',
    text: 'text-amber-950',
    banner: 'from-amber-500 via-orange-500 to-rose-500',
    iconText: 'text-amber-600',
  },
  quiz: {
    iconBg: 'bg-rose-500 text-white',
    activeBg: 'bg-gradient-to-r from-rose-50 to-pink-50',
    activeBorder: 'border-rose-300',
    text: 'text-rose-900',
    banner: 'from-rose-500 via-pink-500 to-violet-600',
    iconText: 'text-rose-600',
  },
  summary: {
    iconBg: 'bg-yellow-500 text-white',
    activeBg: 'bg-gradient-to-r from-yellow-50 to-amber-50',
    activeBorder: 'border-yellow-300',
    text: 'text-amber-950',
    banner: 'from-amber-400 via-yellow-500 to-orange-500',
    iconText: 'text-amber-600',
  },
};

const STATUS_META: Record<SectionStatus, { label: string; color: string }> = {
  not_started: { label: 'Chưa học', color: 'text-slate-400' },
  in_progress: { label: 'Đang học', color: 'text-amber-600' },
  completed: { label: 'Đã hoàn thành', color: 'text-emerald-600' },
};

export default function App() {
  const [state, setState] = useState<AppProgressState>(() => loadState());
  const [viewMode, setViewMode] = useState<'home' | 'lesson'>('home');
  const [activeSection, setActiveSection] = useState<SectionId>(state.lastSection || 'warmup');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  // Persist to localStorage on every state update
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Listen to browser fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const progressPercent = computeProgressPercent(state);

  const navigateToSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    setViewMode('lesson');
    setMobileMenuOpen(false);
    setState((prev) => {
      const currentStatus = prev.sectionStatus[sectionId];
      const nextStatus: SectionStatus =
        sectionId === 'summary' && prev.quizAttempt !== null
          ? 'completed'
          : currentStatus === 'not_started'
          ? 'in_progress'
          : currentStatus;
      return {
        ...prev,
        hasStarted: true,
        lastSection: sectionId,
        sectionStatus: {
          ...prev.sectionStatus,
          [sectionId]: nextStatus,
        },
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateProfile = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, profile }));
  };

  const handleUpdateRoster = (roster: StudentProfile[]) => {
    setState((prev) => ({ ...prev, roster }));
  };

  const handleWarmupPrediction = (predictionId: string) => {
    setState((prev) => {
      const wasDone = prev.sectionStatus.warmup === 'completed';
      if (!wasDone) {
        fireCelebrationConfetti('small');
      }
      return {
        ...prev,
        warmupPrediction: predictionId,
        sectionStatus: {
          ...prev.sectionStatus,
          warmup: 'completed',
        },
      };
    });
  };

  const handleMarkPracticeDone = (key: string) => {
    setState((prev) => {
      const nextPractices = { ...prev.practiceCompleted, [key]: true };
      const nextStatus = { ...prev.sectionStatus };

      // Auto-complete sections when required core practice activities are done
      if (nextPractices['ratio_p1']) nextStatus.ratio = 'completed';
      if (nextPractices['prop_p1']) nextStatus.proportional = 'completed';
      if (nextPractices['thales_p1']) nextStatus.thales = 'completed';
      if (nextPractices['converse_p1']) nextStatus.converse = 'completed';
      if (nextPractices['app_p1'] && nextPractices['app_p2']) {
        nextStatus.applications = 'completed';
      }

      return {
        ...prev,
        practiceCompleted: nextPractices,
        sectionStatus: nextStatus,
      };
    });
  };

  const handleSubmitQuiz = (attempt: QuizAttempt) => {
    setState((prev) => {
      const next: AppProgressState = {
        ...prev,
        quizAttempt: attempt,
        sectionStatus: {
          ...prev.sectionStatus,
          quiz: 'completed',
        },
      };
      return next;
    });
  };

  const handleClearQuizForRetry = () => {
    setState((prev) => ({
      ...prev,
      quizAttempt: null,
      quizDraftAnswers: {},
      sectionStatus: {
        ...prev.sectionStatus,
        quiz: 'in_progress',
      },
    }));
  };

  const handleConfirmReset = () => {
    clearState();
    const fresh = createInitialState();
    // Preserve teacher roster if desired? No, full clean reset of student progress & keep UX clear.
    setState(fresh);
    setActiveSection('warmup');
    setViewMode('home');
    setResetModalOpen(false);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in certain iframe permissions
    }
  };

  const prevId = getPrevSectionId(activeSection);
  const nextId = getNextSectionId(activeSection);
  const currentMeta = SECTIONS.find((s) => s.id === activeSection)!;

  if (viewMode === 'home') {
    return (
      <>
        <HomeView
          state={state}
          progressPercent={progressPercent}
          onUpdateProfile={handleUpdateProfile}
          onUpdateRoster={handleUpdateRoster}
          onStart={(target) => navigateToSection(target)}
          onRequestReset={() => setResetModalOpen(true)}
        />
        <ConfirmModal
          open={resetModalOpen}
          title="Đặt lại toàn bộ tiến độ học tập?"
          description="Mọi thông tin tên học sinh, kết quả bài luyện tập và điểm kiểm tra đã lưu trên thiết bị này sẽ bị xóa. Em có chắc muốn bắt đầu lại từ đầu?"
          confirmLabel="Đặt lại tiến độ"
          cancelLabel="Giữ lại"
          destructive
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen notebook-canvas flex flex-col">
      {/* Top Bar with rainbow notebook ribbon */}
      <div className="no-print sticky top-0 z-30">
        <div className="h-1.5 w-full rainbow-ribbon" />
        <header className="h-16 border-b border-indigo-100 bg-white/95 backdrop-blur-md px-4 lg:px-6 flex items-center justify-between gap-4 shadow-[0_4px_18px_-10px_rgba(79,70,229,0.2)]">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở mục lục bài học"
              className="lg:hidden rounded-xl border border-indigo-200 bg-indigo-50 p-2 text-indigo-700 hover:bg-indigo-100"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="font-display text-lg font-extrabold tracking-tight bg-gradient-to-r from-sky-600 via-blue-600 to-violet-600 bg-clip-text text-transparent hover:opacity-85 transition whitespace-nowrap shrink-0"
            >
              MathBook 8
            </button>
          </div>

          {/* Center vibrant progress bar */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-md mx-4">
            <div className="h-3 flex-1 rounded-full bg-indigo-100/90 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  progressPercent === 100
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
                    : 'bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-extrabold text-indigo-700 tabular-nums w-10 text-right">
              {progressPercent}%
            </span>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-xs font-bold text-indigo-900 max-w-[160px] truncate">
              {state.profile.name}
              {state.profile.className ? ` · ${state.profile.className}` : ''}
            </span>

            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition whitespace-nowrap shrink-0"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Thoát toàn màn hình' : 'Chế độ học toàn màn hình'}
              aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Chế độ học toàn màn hình'}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 transition shrink-0"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              title="Đặt lại tiến độ"
              aria-label="Đặt lại tiến độ"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-80 max-w-[85vw] bg-white h-full border-r border-slate-200 p-4 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <p className="font-display font-bold text-slate-900">Mục lục bài học</p>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="my-3 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-600">
                <span>Tiến độ</span>
                <span className="font-mono text-blue-700 tabular-nums">{progressPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <nav className="space-y-1.5 flex-1">
              {SECTIONS.map((sec) => {
                const Icon = SECTION_ICONS[sec.id];
                const status = state.sectionStatus[sec.id];
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigateToSection(sec.id)}
                    className={`w-full text-left rounded-xl p-3 flex items-start gap-3 transition ${
                      isActive
                        ? 'bg-sky-50 border border-blue-200 text-blue-950'
                        : 'border border-transparent hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 mt-0.5 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold leading-tight">
                        {sec.order}. {sec.title}
                      </p>
                      <p className={`text-[11px] font-semibold mt-0.5 inline-flex items-center gap-1 ${STATUS_META[status].color}`}>
                        {status === 'completed' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : status === 'in_progress' ? (
                          <Clock className="h-3 w-3" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                        {STATUS_META[status].label}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Workspace Layout */}
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* Desktop Sidebar with Color-Coded Chapter Tabs */}
        <aside className="no-print hidden lg:flex flex-col w-72 shrink-0 border-r border-indigo-100/90 bg-white/90 backdrop-blur-sm p-4 sticky top-[70px] h-[calc(100vh-70px)] overflow-y-auto">
          <div className="rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-600 p-4 mb-4 text-white shadow-md shadow-indigo-500/20">
            <p className="text-[11px] font-bold text-sky-100">Bài 15 · Toán 8</p>
            <h2 className="font-display text-base font-extrabold leading-snug mt-0.5">
              Định lí Thalès trong tam giác
            </h2>
          </div>

          <nav className="space-y-1.5 flex-1" aria-label="Danh sách bài học">
            {SECTIONS.map((sec) => {
              const Icon = SECTION_ICONS[sec.id];
              const theme = SECTION_COLORS[sec.id];
              const status = state.sectionStatus[sec.id];
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateToSection(sec.id)}
                  className={`w-full text-left rounded-2xl px-3 py-2.5 flex items-center gap-3 border transition ${
                    isActive
                      ? `${theme.activeBg} ${theme.activeBorder} ${theme.text} shadow-sm`
                      : 'border-transparent hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition ${
                      isActive
                        ? `${theme.iconBg} shadow-sm`
                        : status === 'completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : `bg-slate-100 ${theme.iconText}`
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={`text-[13px] leading-snug ${isActive ? 'font-extrabold' : 'font-semibold'}`}>
                      {sec.order}. {sec.title}
                    </p>
                    <p className={`mt-0.5 text-[11px] font-semibold inline-flex items-center gap-1 ${STATUS_META[status].color}`}>
                      {status === 'completed' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : status === 'in_progress' ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <Circle className="h-3 w-3" />
                      )}
                      {STATUS_META[status].label}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50/80 p-3.5 mt-4 text-[11px] text-amber-950 space-y-1">
            <p className="font-extrabold">Mẹo học tập</p>
            <p className="leading-relaxed">
              Hoàn thành bài luyện tập trong mỗi mục và nộp bài kiểm tra cuối bài để đạt 100% tiến độ.
            </p>
          </div>
        </aside>

        {/* Active Lesson Content */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div key={activeSection} className="animate-page-enter max-w-4xl mx-auto space-y-8">
            {/* Vibrant chapter color header strip */}
            <div className={`no-print rounded-3xl bg-gradient-to-r ${SECTION_COLORS[activeSection].banner} px-6 py-4 text-white shadow-lg shadow-indigo-500/15 flex items-center justify-between gap-4`}>
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-11 w-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                  {(() => {
                    const ActiveIcon = SECTION_ICONS[activeSection];
                    return <ActiveIcon className="h-5.5 w-5.5 text-white" />;
                  })()}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white/85">
                    Chủ đề {currentMeta.order} / {SECTIONS.length}
                  </p>
                  <p className="font-display text-lg sm:text-xl font-extrabold truncate">
                    {currentMeta.title}
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 border border-white/30 px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                {STATUS_META[state.sectionStatus[activeSection]].label}
              </span>
            </div>
            {activeSection === 'warmup' && (
              <WarmupSection
                selectedPrediction={state.warmupPrediction}
                onSelectPrediction={handleWarmupPrediction}
              />
            )}

            {activeSection === 'ratio' && (
              <Lesson1Ratio
                practiceCompleted={state.practiceCompleted}
                onMarkPracticeDone={handleMarkPracticeDone}
              />
            )}

            {activeSection === 'proportional' && (
              <Lesson2Proportional
                practiceCompleted={state.practiceCompleted}
                onMarkPracticeDone={handleMarkPracticeDone}
              />
            )}

            {activeSection === 'thales' && (
              <Lesson3Thales
                practiceCompleted={state.practiceCompleted}
                onMarkPracticeDone={handleMarkPracticeDone}
              />
            )}

            {activeSection === 'converse' && (
              <Lesson4Converse
                practiceCompleted={state.practiceCompleted}
                onMarkPracticeDone={handleMarkPracticeDone}
              />
            )}

            {activeSection === 'applications' && (
              <ApplicationsSection
                practiceCompleted={state.practiceCompleted}
                onMarkPracticeDone={handleMarkPracticeDone}
              />
            )}

            {activeSection === 'quiz' && (
              <QuizSection
                draftAnswers={state.quizDraftAnswers}
                quizAttempt={state.quizAttempt}
                onUpdateDraft={(answers) =>
                  setState((prev) => ({ ...prev, quizDraftAnswers: answers }))
                }
                onSubmitAttempt={handleSubmitQuiz}
                onClearAttemptForRetry={handleClearQuizForRetry}
                onGoToSummary={() => navigateToSection('summary')}
              />
            )}

            {activeSection === 'summary' && (
              <SummarySection
                state={state}
                progressPercent={progressPercent}
                onReviewLessons={() => navigateToSection('ratio')}
                onRetryQuiz={() => {
                  handleClearQuizForRetry();
                  navigateToSection('quiz');
                }}
                onJumpToSection={navigateToSection}
              />
            )}

            {/* Bottom Section Navigation Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-200/90">
              <div className="flex items-center gap-2">
                {prevId ? (
                  <button
                    type="button"
                    onClick={() => navigateToSection(prevId)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Quay lại
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setViewMode('home')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap shrink-0"
                  >
                    <Home className="h-4 w-4" />
                    Trang chủ
                  </button>
                )}
              </div>

              <span className="hidden sm:inline text-xs font-medium text-slate-500">
                Mục {currentMeta.order}/8 · {currentMeta.shortTitle}
              </span>

              {nextId ? (
                <button
                  type="button"
                  onClick={() => navigateToSection(nextId)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:brightness-105 transition whitespace-nowrap shrink-0"
                >
                  Tiếp theo
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setViewMode('home')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/25 hover:brightness-105 transition whitespace-nowrap shrink-0"
                >
                  <Home className="h-4 w-4" />
                  Về trang chủ
                </button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Confirm Reset Modal */}
      <ConfirmModal
        open={resetModalOpen}
        title="Đặt lại toàn bộ tiến độ học tập?"
        description="Mọi thông tin tên học sinh, kết quả bài luyện tập và điểm kiểm tra đã lưu trên thiết bị này sẽ bị xóa. Em có chắc muốn bắt đầu lại từ đầu?"
        confirmLabel="Đặt lại tiến độ"
        cancelLabel="Giữ lại"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
