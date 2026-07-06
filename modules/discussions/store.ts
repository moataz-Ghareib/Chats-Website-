'use client';

import { create } from 'zustand';

export interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  date: string;
  body: string;
}

interface DiscussionState {
  comments: Comment[];
  /** Draft question text — persists while the modal is closed/reopened */
  draftQuestion: string;
  setDraftQuestion: (text: string) => void;
  addComment: (body: string) => void;
}

const initialComments: Comment[] = [
  {
    id: 'c1',
    author: 'Student Name Goes Here',
    avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    date: 'Oct 10, 2021',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 'c2',
    author: 'Student Name Goes Here',
    avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    date: 'Oct 15, 2021',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 'c3',
    author: 'Student Name Goes Here',
    avatarUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
    date: 'Oct 19, 2021',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];

export const useDiscussionStore = create<DiscussionState>((set) => ({
  comments: initialComments,
  draftQuestion: '',
  setDraftQuestion: (text) => set({ draftQuestion: text }),
  addComment: (body) =>
    set((state) => ({
      comments: [
        ...state.comments,
        {
          id: `c${Date.now()}`,
          author: 'You',
          avatarUrl:
            'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
          date: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          body,
        },
      ],
    })),
}));
