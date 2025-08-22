export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  image: string;
  muscleGroup: string;
  equipment: 'dumbbell' | 'barbell';
  instructions: string[];
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
  isRest: boolean;
}