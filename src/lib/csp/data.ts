
export type CourseType = 'Lecture' | 'TD' | 'TP';

export interface Slot {
  id: string;
  day: string;
  period: number; // 1 to 5
}

export interface Teacher {
  id: string;
  name: string;
}

export interface Group {
  id: string;
}

export interface Variable {
  id: string;
  courseName: string;
  type: CourseType;
  teacherId: string;
  groupIds: string[]; // Lectures: all groups, TD/TP: one group
}

export const GROUPS: Group[] = [
  { id: 'G1' },
  { id: 'G2' },
  { id: 'G3' },
];

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

export const SLOTS: Slot[] = [
  ...[1, 2, 3, 4, 5].map(p => ({ id: `Sun_${p}`, day: 'Sunday', period: p })),
  ...[1, 2, 3, 4, 5].map(p => ({ id: `Mon_${p}`, day: 'Monday', period: p })),
  ...[1, 2, 3].map(p => ({ id: `Tue_${p}`, day: 'Tuesday', period: p })),
  ...[1, 2, 3, 4, 5].map(p => ({ id: `Wed_${p}`, day: 'Wednesday', period: p })),
  ...[1, 2, 3, 4, 5].map(p => ({ id: `Thu_${p}`, day: 'Thursday', period: p })),
];

export const TEACHERS: Teacher[] = Array.from({ length: 12 }, (_, i) => ({
  id: `T${i + 1}`,
  name: `Teacher ${i + 1}`,
}));

export const VARIABLES: Variable[] = [
  // Sécurité (T1)
  { id: 'Sec_Lec', courseName: 'Sécurité', type: 'Lecture', teacherId: 'T1', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `Sec_TD_${g.id}`, courseName: 'Sécurité', type: 'TD' as const, teacherId: 'T1', groupIds: [g.id] })),

  // Méthodes Formelles (T2)
  { id: 'MF_Lec', courseName: 'Méthodes Formelles', type: 'Lecture', teacherId: 'T2', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `MF_TD_${g.id}`, courseName: 'Méthodes Formelles', type: 'TD' as const, teacherId: 'T2', groupIds: [g.id] })),

  // Analyse Numérique (T3)
  { id: 'AN_Lec', courseName: 'Analyse Numérique', type: 'Lecture', teacherId: 'T3', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `AN_TD_${g.id}`, courseName: 'Analyse Numérique', type: 'TD' as const, teacherId: 'T3', groupIds: [g.id] })),

  // Entrepreneuriat (T4)
  { id: 'Ent_Lec', courseName: 'Entrepreneuriat', type: 'Lecture', teacherId: 'T4', groupIds: ['G1', 'G2', 'G3'] },

  // Recherche Opérationnelle 2 (T5)
  { id: 'RO2_Lec', courseName: 'Recherche Opérationnelle 2', type: 'Lecture', teacherId: 'T5', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `RO2_TD_${g.id}`, courseName: 'Recherche Opérationnelle 2', type: 'TD' as const, teacherId: 'T5', groupIds: [g.id] })),

  // Distributed Architecture & Intensive Computing (T6)
  { id: 'DAIC_Lec', courseName: 'Distributed Architecture', type: 'Lecture', teacherId: 'T6', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `DAIC_TD_${g.id}`, courseName: 'Distributed Architecture', type: 'TD' as const, teacherId: 'T6', groupIds: [g.id] })),

  // Réseaux 2: T7 (Lec), T8 (TD), T9 (TP)
  { id: 'R2_Lec', courseName: 'Réseaux 2', type: 'Lecture', teacherId: 'T7', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `R2_TD_${g.id}`, courseName: 'Réseaux 2', type: 'TD' as const, teacherId: 'T8', groupIds: [g.id] })),
  ...GROUPS.map(g => ({ id: `R2_TP_${g.id}`, courseName: 'Réseaux 2', type: 'TP' as const, teacherId: 'T9', groupIds: [g.id] })),

  // Artificial Intelligence: T10 (Lec), T11 (TD), T12 (TP)
  { id: 'AI_Lec', courseName: 'Artificial Intelligence', type: 'Lecture', teacherId: 'T10', groupIds: ['G1', 'G2', 'G3'] },
  ...GROUPS.map(g => ({ id: `AI_TD_${g.id}`, courseName: 'Artificial Intelligence', type: 'TD' as const, teacherId: 'T11', groupIds: [g.id] })),
  ...GROUPS.map(g => ({ id: `AI_TP_${g.id}`, courseName: 'Artificial Intelligence', type: 'TP' as const, teacherId: 'T12', groupIds: [g.id] })),
];  
