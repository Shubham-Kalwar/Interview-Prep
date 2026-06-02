import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'text-green-500 bg-green-500/10';
    case 'medium':
      return 'text-yellow-500 bg-yellow-500/10';
    case 'hard':
      return 'text-red-500 bg-red-500/10';
    default:
      return 'text-gray-500 bg-gray-500/10';
  }
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    DATA_STRUCTURES: 'bg-blue-500/10 text-blue-500',
    ALGORITHMS: 'bg-purple-500/10 text-purple-500',
    SYSTEM_DESIGN: 'bg-pink-500/10 text-pink-500',
    BEHAVIORAL: 'bg-orange-500/10 text-orange-500',
    DATABASE: 'bg-cyan-500/10 text-cyan-500',
    FRONTEND: 'bg-teal-500/10 text-teal-500',
    BACKEND: 'bg-indigo-500/10 text-indigo-500',
  };
  return colors[category] || 'bg-gray-500/10 text-gray-500';
}
