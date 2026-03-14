// ============================================================
// AGENT 1: COPY — All user-facing strings for Checkmate
// Warm, human, and clever. Not corporate.
// ============================================================

export const copy = {
  app: {
    name: 'Checkmate',
    tagline: 'Your day, beautifully organized.',
    taglineSub: 'Tasks you actually finish.',
  },

  auth: {
    loginTab: 'Sign in',
    signupTab: 'Create account',

    loginHeading: 'Welcome back.',
    loginSubheading: "Let's see what you've got to crush today.",

    signupHeading: 'Join Checkmate.',
    signupSubheading: 'A new list awaits. Make it count.',

    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••',
    passwordConfirmLabel: 'Confirm password',
    passwordConfirmPlaceholder: '••••••••',

    loginButton: 'Sign in',
    signupButton: 'Create account',
    loginButtonLoading: 'Signing in…',
    signupButtonLoading: 'Creating your account…',

    switchToSignup: "Don't have an account? Sign up",
    switchToLogin: 'Already have an account? Sign in',

    errors: {
      invalidCredentials: "That email or password didn't match. Try again?",
      emailInUse: 'This email is already taken. Try signing in instead.',
      weakPassword: 'Password needs to be at least 6 characters.',
      generic: 'Something went sideways. Give it another shot.',
      networkError: 'Check your connection and try again.',
    },

    success: {
      signedIn: "You're in! Let's get to it. ✓",
      accountCreated: 'Account created! You're good to go. 🎉',
    },
  },

  tasks: {
    addPlaceholder: "What needs to get done?",
    addButton: 'Add task',
    addButtonLoading: 'Adding…',

    dueDateLabel: 'Due date',
    dueDatePlaceholder: 'Pick a date',
    priorityLabel: 'Priority',

    priorities: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
    },

    filters: {
      all: 'All',
      active: 'Active',
      completed: 'Done',
    },

    filterByPriority: 'Filter by priority',
    clearFilters: 'Clear filters',

    deleteConfirm: 'Delete this task?',
    deleteButton: 'Delete',
    markComplete: 'Mark as complete',
    markIncomplete: 'Mark as active',

    empty: {
      all: "No tasks yet — you're either a legend or just getting started.",
      active: "All clear! Every task is done. Treat yourself. 🎉",
      completed: "Nothing done yet. Now's a great time to start.",
      filtered: "No tasks match these filters.",
    },

    toasts: {
      added: 'Task added ✓',
      deleted: 'Task removed.',
      completed: 'Nicely done! ✓',
      uncompleted: 'Back on the list.',
      reordered: 'Order saved.',
      error: "Hmm, something went wrong. Try again?",
    },
  },

  dashboard: {
    greeting: (name: string) => `Hey, ${name}. 👋`,
    greetingGeneric: 'Ready to get things done?',
    signOutButton: 'Sign out',
    taskCount: (n: number) =>
      n === 0
        ? 'No tasks'
        : n === 1
        ? '1 task'
        : `${n} tasks`,
    completedCount: (done: number, total: number) =>
      `${done} of ${total} completed`,
  },
} as const;

export type Copy = typeof copy;
