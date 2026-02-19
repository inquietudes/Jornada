export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student";
  turma: "A" | "B" | "C";
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  featured: boolean;
  createdAt: Date;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  youtubeId: string;
  pdfUrl: string;
  description: string;
  order: number;
}

export interface Question {
  id: string;
  lessonId: string;
  text: string;
  options: string[];
  correctOption: number;
}

export interface Progress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
}
