import { WorkoutDay } from '../types/workout';

export const workoutPlan: WorkoutDay[] = [
  {
    day: 'Monday',
    focus: 'Upper Body - Chest & Triceps',
    isRest: false,
    exercises: [
      {
        id: 'db-bench',
        name: 'Dumbbell Bench Press',
        sets: 3,
        reps: '12-15',
        rest: '60s',
        image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg',
        muscleGroup: 'Chest',
        equipment: 'dumbbell',
        instructions: [
          'Lie on bench with dumbbells in each hand',
          'Press dumbbells up and together',
          'Lower with control to chest level'
        ]
      },
      {
        id: 'db-flyes',
        name: 'Dumbbell Flyes',
        sets: 3,
        reps: '10-12',
        rest: '45s',
        image: 'https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg',
        muscleGroup: 'Chest',
        equipment: 'dumbbell',
        instructions: [
          'Lie on bench with arms extended',
          'Lower dumbbells in wide arc',
          'Squeeze chest muscles at top'
        ]
      },
      {
        id: 'db-tricep',
        name: 'Dumbbell Tricep Extension',
        sets: 3,
        reps: '10-12',
        rest: '45s',
        image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg',
        muscleGroup: 'Triceps',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbell overhead with both hands',
          'Lower behind head keeping elbows still',
          'Extend arms back to start position'
        ]
      },
      {
        id: 'db-shoulder-press',
        name: 'Dumbbell Shoulder Press',
        sets: 3,
        reps: '10-12',
        rest: '60s',
        image: 'https://images.pexels.com/photos/3757956/pexels-photo-3757956.jpeg',
        muscleGroup: 'Shoulders',
        equipment: 'dumbbell',
        instructions: [
          'Sit with dumbbells at shoulder height',
          'Press straight up overhead',
          'Lower with control'
        ]
      }
    ]
  },
  {
    day: 'Tuesday',
    focus: 'Lower Body - Legs & Glutes',
    isRest: false,
    exercises: [
      {
        id: 'db-squats',
        name: 'Dumbbell Squats',
        sets: 4,
        reps: '15-20',
        rest: '90s',
        image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg',
        muscleGroup: 'Legs',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells at sides or shoulders',
          'Squat down keeping chest up',
          'Push through heels to stand'
        ]
      },
      {
        id: 'db-lunges',
        name: 'Dumbbell Lunges',
        sets: 3,
        reps: '12 each leg',
        rest: '60s',
        image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg',
        muscleGroup: 'Legs & Glutes',
        equipment: 'dumbbell',
        instructions: [
          'Step forward into lunge position',
          'Lower back knee toward ground',
          'Push back to starting position'
        ]
      },
      {
        id: 'db-deadlift',
        name: 'Dumbbell Romanian Deadlift',
        sets: 3,
        reps: '12-15',
        rest: '75s',
        image: 'https://images.pexels.com/photos/3768593/pexels-photo-3768593.jpeg',
        muscleGroup: 'Hamstrings & Glutes',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells in front of thighs',
          'Hinge at hips, push hips back',
          'Return to standing squeezing glutes'
        ]
      },
      {
        id: 'db-calf-raise',
        name: 'Dumbbell Calf Raises',
        sets: 3,
        reps: '15-20',
        rest: '45s',
        image: 'https://images.pexels.com/photos/4474052/pexels-photo-4474052.jpeg',
        muscleGroup: 'Calves',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells at sides',
          'Rise up on toes',
          'Lower with control'
        ]
      }
    ]
  },
  {
    day: 'Wednesday',
    focus: 'Upper Body - Back & Biceps',
    isRest: false,
    exercises: [
      {
        id: 'db-rows',
        name: 'Bent Over Dumbbell Rows',
        sets: 3,
        reps: '12-15',
        rest: '60s',
        image: 'https://images.pexels.com/photos/3757954/pexels-photo-3757954.jpeg',
        muscleGroup: 'Back',
        equipment: 'dumbbell',
        instructions: [
          'Bend over with dumbbells in hands',
          'Pull dumbbells to ribcage',
          'Squeeze shoulder blades together'
        ]
      },
      {
        id: 'db-bicep-curl',
        name: 'Dumbbell Bicep Curls',
        sets: 3,
        reps: '12-15',
        rest: '45s',
        image: 'https://images.pexels.com/photos/3757943/pexels-photo-3757943.jpeg',
        muscleGroup: 'Biceps',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells at sides',
          'Curl up keeping elbows still',
          'Lower with control'
        ]
      },
      {
        id: 'bb-rows',
        name: 'Barbell Rows',
        sets: 3,
        reps: '10-12',
        rest: '75s',
        image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg',
        muscleGroup: 'Back',
        equipment: 'barbell',
        instructions: [
          'Bend over holding barbell',
          'Pull bar to lower chest',
          'Lower with control'
        ]
      },
      {
        id: 'hammer-curls',
        name: 'Hammer Curls',
        sets: 3,
        reps: '12-15',
        rest: '45s',
        image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg',
        muscleGroup: 'Biceps',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells with neutral grip',
          'Curl up like hammering',
          'Lower slowly'
        ]
      }
    ]
  },
  {
    day: 'Thursday',
    focus: 'Lower Body - Strength Focus',
    isRest: false,
    exercises: [
      {
        id: 'bb-squats',
        name: 'Barbell Back Squats',
        sets: 4,
        reps: '8-12',
        rest: '2min',
        image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg',
        muscleGroup: 'Legs',
        equipment: 'barbell',
        instructions: [
          'Position bar on upper back',
          'Squat down keeping chest up',
          'Drive through heels'
        ]
      },
      {
        id: 'bb-deadlift',
        name: 'Barbell Deadlift',
        sets: 3,
        reps: '8-10',
        rest: '2min',
        image: 'https://images.pexels.com/photos/3768593/pexels-photo-3768593.jpeg',
        muscleGroup: 'Full Body',
        equipment: 'barbell',
        instructions: [
          'Grip bar with hands outside legs',
          'Keep back straight, lift with legs',
          'Stand tall squeezing glutes'
        ]
      },
      {
        id: 'db-split-squat',
        name: 'Dumbbell Bulgarian Split Squats',
        sets: 3,
        reps: '10 each leg',
        rest: '60s',
        image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg',
        muscleGroup: 'Legs & Glutes',
        equipment: 'dumbbell',
        instructions: [
          'Rear foot elevated on bench',
          'Lower into lunge position',
          'Push through front heel'
        ]
      }
    ]
  },
  {
    day: 'Friday',
    focus: 'Upper Body - Full Upper',
    isRest: false,
    exercises: [
      {
        id: 'bb-bench',
        name: 'Barbell Bench Press',
        sets: 3,
        reps: '8-12',
        rest: '90s',
        image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg',
        muscleGroup: 'Chest',
        equipment: 'barbell',
        instructions: [
          'Lie on bench, grip bar wider than shoulders',
          'Lower bar to chest',
          'Press up with control'
        ]
      },
      {
        id: 'bb-curl',
        name: 'Barbell Curls',
        sets: 3,
        reps: '10-12',
        rest: '60s',
        image: 'https://images.pexels.com/photos/3757943/pexels-photo-3757943.jpeg',
        muscleGroup: 'Biceps',
        equipment: 'barbell',
        instructions: [
          'Stand holding barbell',
          'Curl bar up to chest',
          'Lower with control'
        ]
      },
      {
        id: 'db-lateral-raise',
        name: 'Dumbbell Lateral Raises',
        sets: 3,
        reps: '12-15',
        rest: '45s',
        image: 'https://images.pexels.com/photos/3757956/pexels-photo-3757956.jpeg',
        muscleGroup: 'Shoulders',
        equipment: 'dumbbell',
        instructions: [
          'Hold dumbbells at sides',
          'Raise arms out to sides',
          'Lower with control'
        ]
      }
    ]
  },
  {
    day: 'Saturday',
    focus: 'Active Recovery - Light Training',
    isRest: false,
    exercises: [
      {
        id: 'light-squats',
        name: 'Light Dumbbell Squats',
        sets: 2,
        reps: '15-20',
        rest: '45s',
        image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg',
        muscleGroup: 'Legs',
        equipment: 'dumbbell',
        instructions: [
          'Use lighter weights',
          'Focus on form and mobility',
          'Move slowly and controlled'
        ]
      },
      {
        id: 'light-press',
        name: 'Light Dumbbell Press',
        sets: 2,
        reps: '12-15',
        rest: '45s',
        image: 'https://images.pexels.com/photos/3757956/pexels-photo-3757956.jpeg',
        muscleGroup: 'Shoulders',
        equipment: 'dumbbell',
        instructions: [
          'Use lighter weights',
          'Focus on mobility',
          'Gentle movements'
        ]
      }
    ]
  },
  {
    day: 'Sunday',
    focus: 'Rest Day - Recovery',
    isRest: true,
    exercises: []
  }
];