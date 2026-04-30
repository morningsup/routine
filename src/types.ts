/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RoutineItem {
  id: string;
  title: string;
  time: string; // e.g., "08:00"
  duration: number; // in minutes
  completed: boolean;
  category: 'work' | 'health' | 'personal' | 'rest';
}

export interface UserGoal {
  goal: string;
  preference: string;
}
