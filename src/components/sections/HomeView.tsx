import { useState } from 'react';
import {
  BookOpen,
  Compass,
  Play,
  ArrowRight,
  Users,
  Plus,
  Trash2,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { AppProgressState, SectionId, SECTIONS, StudentProfile } from '../../types';
import { OwlMascot } from '../common/OwlMascot';

interface HomeViewProps {
  state: AppProgressState;
  progressPercent: number;
  onUpdateProfile: (profile: StudentProfile) => void;
  onUpdateRoster: (roster: StudentProfile[]) => void;
  onStart: (targetSection: SectionId) => void;
  onRequestReset: () => void;
}

export function HomeView({
  state,
  progressPercent,
  onUpdateProfile,
  onUpdateRoster,
  onStart,
  onRequestReset,
}: HomeViewProps) {
  const [name, setName] = useState(state.profile.name);
  const [className, setClassName] = useState(state.profile.className);
  const [formError, setFormError] = useState('');
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [rosterInput, setRosterInput] = useState('');
  const [rosterClass, setRosterClass] = useState(state.profile.className || '8A1');

  const handleStart = (target: SectionId) => {
    const trimmedName = name.trim();
    const trimmedClass = className.trim();
    if (!trimmedName) {
      setFormError('Em hãy nhập hoặc chọn họ và tên trước khi bắt đầu nhé!');
      return;
    }
    setFormError('');
    onUpdateProfile({
      name: trimmedName,
      className: trimmedClass || '8A',
    });
    onStart(target);
  };

  const handleImportRoster = () => {
    const lines = rosterInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const newStudents: StudentProfile[] = lines.map((line) => {
      // Support "Nguyễn Văn A - 8A1" or just "Nguyễn Văn A"
      const parts = line.split(/[-–|,]/).map((p) => p.trim());
      return {
        name: parts[0],
        className: parts[1] || rosterClass.trim() || '8A',
      };
    });

    const merged = [...state.roster];
    for (const s of newStudents) {
      const exists = merged.some(
        (m) => m.name.toLowerCase() === s.name.toLowerCase() && m.className.toLowerCase() === s.className.toLowerCase()
      );
      if (!exists) merged.push(s);
    }
    onUpdateRoster(merged);
    setRosterInput('');
  };

  const completedSectionsCount = SECTIONS.filter(
    (s) => s.id !== 'summary' && state.sectionStatus[s.id] === 'completed'
  ).length;

  return (
    <div className="min-h-screen notebook-canvas px-4 py-8 sm:px-6 lg:px-10 flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl space-y-6">
        {/* Main Digital Notebook Cover */}
        <div className="rounded-3xl border-2 border-white bg-white shadow-[0_24px_60px_-20px_rgba(79,70,229,0.28)] overflow-hidden">
          <div className="h-2.5 w-full rainbow-ribbon" />
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-stretch">
          {/* Left Cover Content */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-3.5 py-1.5 rounded-full">
                <BookOpen className="h-4 w-4 text-indigo-600" />
                <span>Toán 8</span>
                <span aria-hidden="true" className="text-indigo-300">·</span>
                <span className="text-purple-700">Kết nối tri thức với cuộc sống</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold leading-[1.12] tracking-tight text-slate-900 [text-wrap:balance]">
                  MathBook 8 – Khám phá{' '}
                  <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                    định lí Thalès
                  </span>
                </h1>
                <p className="text-base sm:text-lg font-extrabold text-fuchsia-600">
                  Bài 15: Định lí Thalès trong tam giác
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Cuốn sổ tay học tập tương tác giúp em tự tay kéo điểm, khám phá quy luật song song – tỉ lệ, luyện tập có gợi ý từng bước và kiểm tra củng cố ngay trên thiết bị.
                </p>
              </div>

              {/* Progress summary bar */}
              <div className="rounded-2xl border-2 border-sky-200/80 bg-gradient-to-r from-sky-50 via-indigo-50/70 to-amber-50/70 p-4 space-y-2 max-w-xl">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-indigo-900">Tiến độ học tập</span>
                  <span className="font-mono text-blue-700 tabular-nums">
                    {progressPercent}% ({completedSectionsCount}/7 mục)
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-white/90 border border-sky-200/70 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Student entry form */}
            <div className="space-y-4 max-w-xl">
              {state.roster.length > 0 && (
                <div className="space-y-1.5">
                  <label htmlFor="roster-select" className="text-xs font-bold text-slate-700 block">
                    Chọn tên nhanh từ danh sách lớp
                  </label>
                  <select
                    id="roster-select"
                    value=""
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      if (!Number.isNaN(idx) && state.roster[idx]) {
                        setName(state.roster[idx].name);
                        setClassName(state.roster[idx].className);
                        setFormError('');
                      }
                    }}
                    className="w-full rounded-xl border-2 border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">-- Chọn học sinh --</option>
                    {state.roster.map((s, idx) => (
                      <option key={`${s.name}-${idx}`} value={idx}>
                        {s.name} ({s.className})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid sm:grid-cols-[1.45fr_0.55fr] gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="student-name" className="text-xs font-bold text-slate-700 block">
                    Họ và tên học sinh
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setFormError('');
                    }}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="student-class" className="text-xs font-bold text-slate-700 block">
                    Lớp
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="8A1"
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
                  />
                </div>
              </div>

              {formError && <p className="text-xs font-bold text-rose-600">{formError}</p>}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleStart('warmup')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-500/30 hover:brightness-105 active:scale-[0.99] transition whitespace-nowrap shrink-0"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Bắt đầu khám phá
                </button>

                {state.hasStarted && (
                  <button
                    type="button"
                    onClick={() => handleStart(state.lastSection)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-fuchsia-300 bg-gradient-to-r from-violet-50 to-fuchsia-50 px-5 py-3 text-sm font-bold text-violet-800 hover:from-violet-100 hover:to-fuchsia-100 transition whitespace-nowrap shrink-0"
                  >
                    Tiếp tục bài học
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                {state.hasStarted && (
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Đặt lại tiến độ
                  </button>
                )}
              </div>

              <div className="pt-1 flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => setShowTeacherPanel((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-bold text-indigo-700 hover:text-fuchsia-600 underline-offset-4 hover:underline"
                >
                  <Users className="h-3.5 w-3.5" />
                  {showTeacherPanel ? 'Ẩn tùy chọn giáo viên' : 'Giáo viên: Nhập danh sách học sinh'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Geometric Notebook Visual Panel */}
          <div className="bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-600 p-6 sm:p-10 flex flex-col items-center justify-between gap-6 relative overflow-hidden">
            {/* Decorative soft color orbs */}
            <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-yellow-300/30 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-cyan-300/30 blur-2xl" />

            {/* Crisp animated geometric triangle illustration */}
            <div className="relative animate-gentle-float w-full max-w-[380px] rounded-2xl border-2 border-white/80 bg-white/95 p-4 shadow-xl">
              <svg viewBox="0 0 360 255" className="w-full block" role="img" aria-label="Hình minh họa định lí Thalès trong tam giác">
                {/* Decorative colored accents */}
                <circle cx="182" cy="34" r="26" fill="#FEF08A" opacity="0.95" />
                <circle cx="310" cy="60" r="10" fill="#F9A8D4" opacity="0.7" />
                <circle cx="52" cy="78" r="8" fill="#7DD3FC" opacity="0.85" />
                <path d="M40 218 A48 48 0 0 1 78 185" fill="none" stroke="#A5B4FC" strokeWidth="2" strokeDasharray="3 3" />
                {/* Triangle ABC */}
                <polygon points="182,34 48,216 316,216" fill="#E0F2FE" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round" />
                {/* Inner similar triangle AMN */}
                <polygon points="182,34 115,125 249,125" fill="#F3E8FF" />
                {/* Parallel line MN */}
                <line x1="115" y1="125" x2="249" y2="125" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
                <line x1="48" y1="216" x2="316" y2="216" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
                {/* Parallel chevrons */}
                <path d="M177 120 L184 125 L177 130" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M177 211 L184 216 L177 221" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

                {/* Highlighted side AM & MB */}
                <line x1="182" y1="34" x2="115" y2="125" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
                <line x1="115" y1="125" x2="48" y2="216" stroke="#C026D3" strokeWidth="5" strokeLinecap="round" />
                {/* Highlighted side AN & NC */}
                <line x1="182" y1="34" x2="249" y2="125" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
                <line x1="249" y1="125" x2="316" y2="216" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />

                {/* Points */}
                {[
                  { x: 182, y: 34, l: 'A', dx: 0, dy: -12, c: '#F59E0B' },
                  { x: 48, y: 216, l: 'B', dx: -16, dy: 8, c: '#1E293B' },
                  { x: 316, y: 216, l: 'C', dx: 16, dy: 8, c: '#1E293B' },
                  { x: 115, y: 125, l: 'M', dx: -17, dy: -2, c: '#2563EB' },
                  { x: 249, y: 125, l: 'N', dx: 17, dy: -2, c: '#059669' },
                ].map((pt) => (
                  <g key={pt.l}>
                    <circle cx={pt.x} cy={pt.y} r="6" fill={pt.c} stroke="#FFFFFF" strokeWidth="2.2" />
                    <text
                      x={pt.x + pt.dx}
                      y={pt.y + pt.dy}
                      textAnchor="middle"
                      fontSize="14.5"
                      fontWeight="800"
                      fill="#0F172A"
                    >
                      {pt.l}
                    </text>
                  </g>
                ))}

                <text x="182" y="242" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="IBM Plex Mono, monospace">
                  MN ∥ BC  ⇔  AM/MB = AN/NC
                </text>
              </svg>
            </div>

            {/* Companion Owl greeting */}
            <div className="relative w-full max-w-[380px] rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-white to-sky-50 p-4 flex items-center gap-4 shadow-lg">
              <OwlMascot mood="welcome" size={76} />
              <div className="space-y-1 text-sm">
                <p className="font-extrabold text-indigo-950">Xin chào, mình là Cú Thông Thái!</p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {state.profile.name
                    ? `Rất vui được gặp lại ${state.profile.name}! Mình cùng hoàn thành bài học nhé.`
                    : 'Nhập tên của em để bắt đầu hành trình khám phá định lí Thalès thú vị này!'}
                </p>
              </div>
            </div>

            <div className="relative flex items-center gap-5 text-xs font-bold text-white/95">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-yellow-300" />
                Hình học động
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                Tự lưu tiến độ
              </span>
            </div>
          </div>
          </div>
        </div>

        {/* Optional Teacher Roster Management Drawer */}
        {showTeacherPanel && (
          <div className="animate-page-enter rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Danh sách học sinh (tùy chọn cho giáo viên)
                </h3>
                <p className="text-xs text-slate-500">
                  Dữ liệu chỉ lưu cục bộ trên trình duyệt của thiết bị này, không gửi ra bên ngoài.
                </p>
              </div>
              {state.roster.length > 0 && (
                <button
                  type="button"
                  onClick={() => onUpdateRoster([])}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa toàn bộ danh sách
                </button>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <label htmlFor="roster-class" className="text-xs font-semibold text-slate-700 shrink-0">
                    Lớp mặc định:
                  </label>
                  <input
                    id="roster-class"
                    type="text"
                    value={rosterClass}
                    onChange={(e) => setRosterClass(e.target.value)}
                    className="w-28 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    placeholder="8A1"
                  />
                </div>
                <textarea
                  value={rosterInput}
                  onChange={(e) => setRosterInput(e.target.value)}
                  rows={4}
                  placeholder={'Mỗi dòng một học sinh, ví dụ:\nNguyễn Minh Anh - 8A1\nTrần Gia Huy - 8A1\nLê Bảo Ngọc'}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={handleImportRoster}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition"
                >
                  <Plus className="h-4 w-4" />
                  Thêm vào danh sách
                </button>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 max-h-48 overflow-y-auto space-y-2">
                <p className="text-xs font-semibold text-slate-600">
                  Đã lưu ({state.roster.length} học sinh)
                </p>
                {state.roster.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Chưa có học sinh nào trong danh sách.</p>
                ) : (
                  <ul className="divide-y divide-slate-200/70 text-sm">
                    {state.roster.map((s, idx) => (
                      <li key={`${s.name}-${idx}`} className="flex items-center justify-between py-1.5 gap-2">
                        <span className="text-slate-800 truncate">
                          {s.name} <span className="text-xs text-slate-500">({s.className})</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateRoster(state.roster.filter((_, i) => i !== idx))}
                          aria-label={`Xóa ${s.name}`}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
