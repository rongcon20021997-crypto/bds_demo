export type Screen =
  | 'home'
  | 'proposals'
  | 'proposal-create'
  | 'proposal-detail'
  | 'training'
  | 'training-course'
  | 'training-quiz'
  | 'rules'
  | 'violations'
  | 'violation-create'
  | 'violation-detail'
  | 'profile'
  | 'notifications';

export interface Proposal {
  id: string;
  title: string;
  type: string;
  branch: string;
  submitter: string;
  approver: string;
  date: string;
  priority: 'Trung bình' | 'Gấp' | 'Thấp';
  status: 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';
  amount?: string;
  content: string;
  attachments: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  initials: string;
  role: string;
  time: string;
  content: string;
  color: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  category: string;
  totalVideos: number;
  totalDuration: string;
  completedVideos: number;
  lessons: Lesson[];
  quiz?: Quiz;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl?: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Rule {
  id: string;
  title: string;
  category: string;
  content: string;
  updatedAt: string;
  icon: string;
}

export interface Violation {
  id: string;
  employee: string;
  department: string;
  violationType: string;
  description: string;
  date: string;
  status: 'Chờ xử lý' | 'Đã xử lý' | 'Đang xem xét';
  penalty?: string;
  issuedBy: string;
}
