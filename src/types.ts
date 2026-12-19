export type SectionId =
  | 'warmup'
  | 'ratio'
  | 'proportional'
  | 'thales'
  | 'converse'
  | 'applications'
  | 'quiz'
  | 'summary';

export type SectionStatus = 'not_started' | 'in_progress' | 'completed';

export interface SectionMeta {
  id: SectionId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'warmup',
    order: 1,
    title: 'Khởi động',
    shortTitle: 'Khởi động',
    subtitle: 'Tình huống đo khoảng cách qua sông',
  },
  {
    id: 'ratio',
    order: 2,
    title: 'Tỉ số của hai đoạn thẳng',
    shortTitle: 'Tỉ số đoạn thẳng',
    subtitle: 'Khái niệm và quy đổi cùng đơn vị',
  },
  {
    id: 'proportional',
    order: 3,
    title: 'Đoạn thẳng tỉ lệ',
    shortTitle: 'Đoạn thẳng tỉ lệ',
    subtitle: 'So sánh tỉ số và ghép cặp tương ứng',
  },
  {
    id: 'thales',
    order: 4,
    title: 'Định lí Thalès trong tam giác',
    shortTitle: 'Định lí Thalès',
    subtitle: 'Hình học động và các hệ thức tỉ lệ',
  },
  {
    id: 'converse',
    order: 5,
    title: 'Định lí Thalès đảo',
    shortTitle: 'Thalès đảo',
    subtitle: 'Điều kiện song song & so sánh thuận – đảo',
  },
  {
    id: 'applications',
    order: 6,
    title: 'Vận dụng thực tế',
    shortTitle: 'Vận dụng thực tế',
    subtitle: 'Giải quyết các bài toán đo đạc và thiết kế',
  },
  {
    id: 'quiz',
    order: 7,
    title: 'Kiểm tra củng cố',
    shortTitle: 'Kiểm tra củng cố',
    subtitle: '8 câu hỏi · 3 mức độ · 10 điểm',
  },
  {
    id: 'summary',
    order: 8,
    title: 'Tổng kết bài học',
    shortTitle: 'Tổng kết',
    subtitle: 'Kết quả học tập và thẻ thành tích',
  },
];

export interface StudentProfile {
  name: string;
  className: string;
}

export interface QuizAttemptQuestionResult {
  questionId: string;
  topic: 'ratio' | 'proportional' | 'thales' | 'converse' | 'applications';
  level: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
}

export interface QuizAttempt {
  score: number; // 0..10
  correctCount: number;
  totalQuestions: number;
  submittedAt: string;
  results: QuizAttemptQuestionResult[];
}

export interface AppProgressState {
  profile: StudentProfile;
  roster: StudentProfile[];
  hasStarted: boolean;
  lastSection: SectionId;
  sectionStatus: Record<SectionId, SectionStatus>;
  practiceCompleted: Record<string, boolean>;
  warmupPrediction: string | null;
  quizAttempt: QuizAttempt | null;
  quizDraftAnswers: Record<string, string>;
}
