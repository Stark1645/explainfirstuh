

import { Concept } from './types';


export const CONCEPTS: Concept[] = [
  {
    id: '1',
    name: 'Photosynthesis',
    category: 'Biology',
    description: 'The process by which green plants and some other organisms use sunlight to synthesize foods from carbon dioxide and water.'
  },
  {
    id: '2',
    name: 'Quantum Entanglement',
    category: 'Physics',
    description: 'A physical phenomenon that occurs when pairs or groups of particles are generated or interact in ways such that the quantum state of each particle cannot be described independently.'
  },
  {
    id: '3',
    name: 'Opportunity Cost',
    category: 'Economics',
    description: 'The loss of potential gain from other alternatives when one alternative is chosen.'
  },
  {
    id: '4',
    name: 'Binary Search',
    category: 'Computer Science',
    description: 'An efficient algorithm for finding an item from a sorted list of items.'
  },
  {
    id: '5',
    name: 'Cognitive Dissonance',
    category: 'Psychology',
    description: 'The mental discomfort experienced by a person who holds two or more contradictory beliefs, ideas, or values.'
  }
];

export const UI_COLORS = {
  primary: 'indigo-600',
  primaryHover: 'indigo-700',
  secondary: 'slate-200',
  accent: 'emerald-500',
  error: 'rose-500',
  warning: 'amber-500'
};
