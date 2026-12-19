export interface QuizOption {
  id: string;
  text: string;
  tex?: string;
}

export interface QuizQuestion {
  id: string;
  level: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  levelLabel: string;
  topic: 'ratio' | 'proportional' | 'thales' | 'converse' | 'applications';
  topicLabel: string;
  prompt: string;
  promptTex?: string;
  diagramProps?: {
    am?: string;
    mb?: string;
    an?: string;
    nc?: string;
    ab?: string;
    ac?: string;
    parallel?: boolean;
    highlight?: 'am' | 'mb' | 'an' | 'nc' | 'none';
    t?: number;
    caption?: string;
  };
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  explanationTex?: string;
}

/**
 * Exactly 8 questions:
 * - 3 Nhận biết (q1, q2, q3)
 * - 3 Thông hiểu (q4, q5, q6)
 * - 2 Vận dụng (q7, q8)
 * Total: 10 points (1,25 điểm per question).
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 3 Nhận biết
  {
    id: 'q1',
    level: 'nhan_biet',
    levelLabel: 'Nhận biết',
    topic: 'ratio',
    topicLabel: 'Tỉ số của hai đoạn thẳng',
    prompt: 'Cho hai đoạn thẳng AB = 5 cm và CD = 100 mm. Tỉ số AB/CD bằng:',
    options: [
      { id: 'a', text: '1/2', tex: '\\dfrac{1}{2}' },
      { id: 'b', text: '1/20', tex: '\\dfrac{1}{20}' },
      { id: 'c', text: '2', tex: '2' },
      { id: 'd', text: '5 cm', tex: '5\\text{ cm}' },
    ],
    correctOptionId: 'a',
    explanation: 'Đổi CD = 100 mm = 10 cm (cùng đơn vị cm). Khi đó AB/CD = 5/10 = 1/2 (tỉ số không có đơn vị).',
    explanationTex: '\\dfrac{AB}{CD} = \\dfrac{5}{10} = \\dfrac{1}{2}',
  },
  {
    id: 'q2',
    level: 'nhan_biet',
    levelLabel: 'Nhận biết',
    topic: 'thales',
    topicLabel: 'Định lí Thalès thuận',
    prompt: 'Cho tam giác ABC có M ∈ AB, N ∈ AC và MN ∥ BC. Hệ thức nào sau đây là ĐÚNG theo định lí Thalès?',
    diagramProps: {
      parallel: true,
      t: 0.46,
      caption: 'MN ∥ BC',
    },
    options: [
      { id: 'a', text: 'AM/MB = AN/NC', tex: '\\dfrac{AM}{MB} = \\dfrac{AN}{NC}' },
      { id: 'b', text: 'AM/MB = NC/AN', tex: '\\dfrac{AM}{MB} = \\dfrac{NC}{AN}' },
      { id: 'c', text: 'AM/AB = NC/AC', tex: '\\dfrac{AM}{AB} = \\dfrac{NC}{AC}' },
      { id: 'd', text: 'MB/AB = AN/AC', tex: '\\dfrac{MB}{AB} = \\dfrac{AN}{AC}' },
    ],
    correctOptionId: 'a',
    explanation: 'Khi MN ∥ BC, các đoạn thẳng tương ứng trên hai cạnh AB và AC phải cùng thứ tự: AM/MB = AN/NC.',
    explanationTex: '\\dfrac{AM}{MB} = \\dfrac{AN}{NC}',
  },
  {
    id: 'q3',
    level: 'nhan_biet',
    levelLabel: 'Nhận biết',
    topic: 'converse',
    topicLabel: 'Định lí Thalès đảo',
    prompt: 'Trong định lí Thalès đảo, từ giả thiết nào sau đây ta có thể suy ra MN ∥ BC (với M ∈ AB, N ∈ AC)?',
    options: [
      { id: 'a', text: 'AM/MB = AN/NC', tex: '\\dfrac{AM}{MB} = \\dfrac{AN}{NC}' },
      { id: 'b', text: 'AM + MB = AN + NC', tex: 'AM + MB = AN + NC' },
      { id: 'c', text: 'AM = AN và MB = NC', tex: 'AM = AN \\text{ và } MB = NC' },
      { id: 'd', text: 'AB = AC', tex: 'AB = AC' },
    ],
    correctOptionId: 'a',
    explanation: 'Định lí Thalès đảo phát biểu: Nếu đường thẳng cắt hai cạnh tam giác tạo ra các đoạn thẳng tương ứng tỉ lệ (AM/MB = AN/NC) thì nó song song với cạnh còn lại (MN ∥ BC).',
  },

  // 3 Thông hiểu
  {
    id: 'q4',
    level: 'thong_hieu',
    levelLabel: 'Thông hiểu',
    topic: 'proportional',
    topicLabel: 'Đoạn thẳng tỉ lệ',
    prompt: 'Trong các bộ bốn đoạn thẳng (AB, CD, EF, GH) dưới đây, bộ nào thỏa mãn AB, CD tỉ lệ với EF, GH?',
    options: [
      { id: 'a', text: 'AB = 4 cm, CD = 6 cm, EF = 6 cm, GH = 9 cm' },
      { id: 'b', text: 'AB = 2 cm, CD = 3 cm, EF = 4 cm, GH = 5 cm' },
      { id: 'c', text: 'AB = 3 cm, CD = 5 cm, EF = 5 cm, GH = 3 cm' },
      { id: 'd', text: 'AB = 4 cm, CD = 8 cm, EF = 3 cm, GH = 9 cm' },
    ],
    correctOptionId: 'a',
    explanation: 'Kiểm tra tỉ số: AB/CD = 4/6 = 2/3 và EF/GH = 6/9 = 2/3. Hai tỉ số bằng nhau nên các đoạn thẳng tương ứng tỉ lệ!',
    explanationTex: '\\dfrac{4}{6} = \\dfrac{6}{9} = \\dfrac{2}{3}',
  },
  {
    id: 'q5',
    level: 'thong_hieu',
    levelLabel: 'Thông hiểu',
    topic: 'thales',
    topicLabel: 'Định lí Thalès thuận',
    prompt: 'Cho △ABC có MN ∥ BC, biết AM = 4 cm, MB = 6 cm, AN = 6 cm. Độ dài đoạn thẳng NC là:',
    diagramProps: {
      am: '4 cm',
      mb: '6 cm',
      an: '6 cm',
      nc: '?',
      parallel: true,
      highlight: 'nc',
      t: 0.4,
      caption: 'MN ∥ BC',
    },
    options: [
      { id: 'a', text: '9 cm' },
      { id: 'b', text: '4 cm' },
      { id: 'c', text: '8 cm' },
      { id: 'd', text: '10 cm' },
    ],
    correctOptionId: 'a',
    explanation: 'Áp dụng định lí Thalès: AM/MB = AN/NC ⇒ 4/6 = 6/NC ⇒ NC = (6 · 6) / 4 = 9 cm.',
    explanationTex: 'NC = \\dfrac{6 \\cdot 6}{4} = 9\\text{ (cm)}',
  },
  {
    id: 'q6',
    level: 'thong_hieu',
    levelLabel: 'Thông hiểu',
    topic: 'converse',
    topicLabel: 'Định lí Thalès đảo',
    prompt: 'Cho △ABC có M ∈ AB, N ∈ AC. Với số liệu nào sau đây thì MN song song với BC?',
    options: [
      { id: 'a', text: 'AM = 2 cm, MB = 4 cm, AN = 3 cm, NC = 6 cm' },
      { id: 'b', text: 'AM = 2 cm, MB = 3 cm, AN = 4 cm, NC = 5 cm' },
      { id: 'c', text: 'AM = 3 cm, MB = 4 cm, AN = 4 cm, NC = 3 cm' },
      { id: 'd', text: 'AM = 5 cm, MB = 10 cm, AN = 4 cm, NC = 9 cm' },
    ],
    correctOptionId: 'a',
    explanation: 'Với bộ (2, 4, 3, 6): AM/MB = 2/4 = 1/2 và AN/NC = 3/6 = 1/2. Hai tỉ số bằng nhau nên theo định lí Thalès đảo suy ra MN ∥ BC.',
    explanationTex: '\\dfrac{2}{4} = \\dfrac{3}{6} = \\dfrac{1}{2} \\implies MN \\parallel BC',
  },

  // 2 Vận dụng
  {
    id: 'q7',
    level: 'van_dung',
    levelLabel: 'Vận dụng',
    topic: 'applications',
    topicLabel: 'Vận dụng thực tế',
    prompt: 'Trên bản vẽ khung giàn mái tam giác ABC có thanh giằng ngang MN ∥ BC (M ∈ AB, N ∈ AC). Biết AM = 3 m, AB = 8 m, AC = 12 m. Độ dài đoạn AN bằng:',
    diagramProps: {
      am: '3 m',
      ab: '8 m',
      an: '?',
      ac: '12 m',
      parallel: true,
      highlight: 'an',
      t: 0.375,
      caption: 'MN ∥ BC',
    },
    options: [
      { id: 'a', text: '4,5 m' },
      { id: 'b', text: '7,5 m' },
      { id: 'c', text: '6 m' },
      { id: 'd', text: '5 m' },
    ],
    correctOptionId: 'a',
    explanation: 'Áp dụng định lí Thalès: AM/AB = AN/AC ⇒ 3/8 = AN/12 ⇒ AN = (3 · 12) / 8 = 36/8 = 4,5 m.',
    explanationTex: 'AN = \\dfrac{3 \\cdot 12}{8} = 4{,}5\\text{ (m)}',
  },
  {
    id: 'q8',
    level: 'van_dung',
    levelLabel: 'Vận dụng',
    topic: 'applications',
    topicLabel: 'Vận dụng thực tế',
    prompt: 'Để đo khoảng cách MB giữa hai bên bờ sông, người ta dựng △ABC có MN ∥ BC (M ∈ AB, N ∈ AC) và đo được AM = 15 m, AN = 10 m, NC = 14 m. Khoảng cách MB bằng:',
    diagramProps: {
      am: '15 m',
      mb: '?',
      an: '10 m',
      nc: '14 m',
      parallel: true,
      highlight: 'mb',
      t: 0.42,
      caption: 'MN ∥ BC',
    },
    options: [
      { id: 'a', text: '21 m' },
      { id: 'b', text: '18 m' },
      { id: 'c', text: '24 m' },
      { id: 'd', text: '19 m' },
    ],
    correctOptionId: 'a',
    explanation: 'Áp dụng định lí Thalès: AM/MB = AN/NC ⇒ 15/MB = 10/14 ⇒ MB = (15 · 14) / 10 = 21 m.',
    explanationTex: 'MB = \\dfrac{15 \\cdot 14}{10} = 21\\text{ (m)}',
  },
];
