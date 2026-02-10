import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Task {
  id: string;
  name: string;
  description: string;
  /** "Weight" in Pip-Boy terms — maps to priority (1-5) */
  weight: number;
  /** "Value" in Pip-Boy terms — maps to estimated effort/points */
  value: number;
  completed: boolean;
  createdAt: number;
}

interface InventoryState {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "completed">) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearCompleted: () => void;
}

const defaultTasks: Task[] = [
  {
    id: "def-1",
    name: "Stimpak",
    description: "Restores 33% HP. Standard issue wasteland healing.",
    weight: 0.5,
    value: 25,
    completed: false,
    createdAt: 0,
  },
  {
    id: "def-2",
    name: "RadAway",
    description: "Removes 50 radiation. Essential in contaminated zones.",
    weight: 0.5,
    value: 30,
    completed: false,
    createdAt: 1,
  },
  {
    id: "def-3",
    name: "Nuka-Cola",
    description: "+2 AP regen. A little piece of the old world.",
    weight: 0.2,
    value: 15,
    completed: false,
    createdAt: 2,
  },
  {
    id: "def-4",
    name: "Bobby Pin",
    description: "Lockpick. One use per pin.",
    weight: 0.1,
    value: 5,
    completed: false,
    createdAt: 3,
  },
  {
    id: "def-5",
    name: "Fusion Core",
    description: "Powers PA and heavy energy weapons. 100/100.",
    weight: 4,
    value: 200,
    completed: false,
    createdAt: 4,
  },
];

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set) => ({
      tasks: defaultTasks,
      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...task,
              id: crypto.randomUUID(),
              completed: false,
              createdAt: Date.now(),
            },
          ],
        })),
      removeTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),
      clearCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((t) => !t.completed),
        })),
    }),
    { name: "pipboy-inventory" },
  ),
);
