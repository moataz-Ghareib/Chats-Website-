'use client';

import { create } from 'zustand';

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'pdf' | 'exam' | 'code';
  duration?: string;
  questions?: number;
  isLocked: boolean;
  isCompleted: boolean;
}

export interface Week {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}

interface CurriculumState {
  weeks: Week[];
  activeLesson: string | null;
  scrollProgress: number;
  examAnswers: Record<string, number>;
  setActiveLesson: (id: string) => void;
  setScrollProgress: (p: number) => void;
  setExamAnswer: (questionId: string, answerIndex: number) => void;
  toggleComplete: (lessonId: string) => void;
}

const initialWeeks: Week[] = [
  {
    id: 'week-1-4',
    title: 'Week 1-4',
    subtitle: 'Advanced story telling techniques for writers: Personas, Characters & Plots',
    lessons: [
      { id: 'l1', title: 'Introduction', type: 'video', duration: '5 MINUTES', isLocked: false, isCompleted: true },
      { id: 'l2', title: 'Course Overview', type: 'video', duration: '8 MINUTES', isLocked: false, isCompleted: true },
      { id: 'l3', title: 'Course Overview', type: 'exam', questions: 0, duration: '10 MINUTES', isLocked: false, isCompleted: false },
      { id: 'l4', title: 'Course Exercise / Reference Files', type: 'pdf', isLocked: false, isCompleted: false },
      { id: 'l5', title: 'Code Editor Installation (Optional if you have one)', type: 'code', isLocked: false, isCompleted: false },
      { id: 'l6', title: 'Embedding PHP in HTML', type: 'pdf', isLocked: false, isCompleted: false },
    ],
  },
  {
    id: 'week-5-8',
    title: 'Week 5-8',
    subtitle: 'Advanced story telling techniques for writers: Personas, Characters & Plots',
    lessons: [
      { id: 'l7', title: 'Defining Functions', type: 'video', isLocked: true, isCompleted: false },
      { id: 'l8', title: 'Function Parameters', type: 'video', isLocked: false, isCompleted: false },
      { id: 'l9', title: 'Return Values From Functions', type: 'exam', questions: 2, duration: '15 MINUTES', isLocked: false, isCompleted: false },
      { id: 'l10', title: 'Global Variable and Scope', type: 'video', isLocked: false, isCompleted: false },
      { id: 'l11', title: 'Newer Way of creating a Constant', type: 'video', isLocked: false, isCompleted: false },
      { id: 'l12', title: 'Constants', type: 'video', isLocked: false, isCompleted: false },
    ],
  },
  {
    id: 'week-9-12',
    title: 'JavaScript Language Basics',
    subtitle: 'Core JavaScript fundamentals and modern ES6+ syntax',
    lessons: [
      { id: 'l13', title: 'Variables and Data Types', type: 'video', isLocked: true, isCompleted: false },
      { id: 'l14', title: 'Functions and Scope', type: 'video', isLocked: true, isCompleted: false },
      { id: 'l15', title: 'Arrays and Objects', type: 'video', isLocked: true, isCompleted: false },
    ],
  },
  {
    id: 'week-13-16',
    title: 'Components & Databinding',
    subtitle: 'React component architecture and data flow patterns',
    lessons: [
      { id: 'l16', title: 'Component Lifecycle', type: 'video', isLocked: true, isCompleted: false },
      { id: 'l17', title: 'Props and State', type: 'video', isLocked: true, isCompleted: false },
      { id: 'l18', title: 'Context API', type: 'video', isLocked: true, isCompleted: false },
    ],
  },
];

export const useCurriculumStore = create<CurriculumState>((set) => ({
  weeks: initialWeeks,
  activeLesson: 'l3',
  scrollProgress: 63,
  examAnswers: {},
  setActiveLesson: (id) => set({ activeLesson: id }),
  setScrollProgress: (p) => set({ scrollProgress: p }),
  setExamAnswer: (questionId, answerIndex) =>
    set((state) => ({
      examAnswers: { ...state.examAnswers, [questionId]: answerIndex },
    })),
  toggleComplete: (lessonId) =>
    set((state) => ({
      weeks: state.weeks.map((w) => ({
        ...w,
        lessons: w.lessons.map((l) =>
          l.id === lessonId ? { ...l, isCompleted: !l.isCompleted } : l
        ),
      })),
    })),
}));
