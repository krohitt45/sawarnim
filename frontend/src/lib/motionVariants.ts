export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export function getIsMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 640;
}

export function getHeroNodeEntryOffset(nodeId: string): { x: number; y: number } {
  switch (nodeId) {
    case 'coding':
      return { x: -56, y: -48 }; // Top-left
    case 'networking':
      return { x: 0, y: -56 }; // Top
    case 'ai':
      return { x: 56, y: -48 }; // Top-right
    case 'web-development':
      return { x: -64, y: 0 }; // Left
    case 'robotics':
      return { x: 64, y: 0 }; // Right
    case 'electronics':
      return { x: -56, y: 48 }; // Bottom-left
    case 'iot':
      return { x: 56, y: 48 }; // Bottom-right
    default:
      return { x: 0, y: -40 };
  }
}

export function getHeroNodeFloatVector(nodeId: string): { x: number[]; y: number[]; duration: number } {
  switch (nodeId) {
    case 'coding':
      return { x: [-2, 2, -2], y: [-5, 4, -5], duration: 5.4 };
    case 'networking':
      return { x: [2, -2, 2], y: [-4, 5, -4], duration: 6.1 };
    case 'ai':
      return { x: [2, -2, 2], y: [5, -4, 5], duration: 5.8 };
    case 'web-development':
      return { x: [-3, 2, -3], y: [-3, 4, -3], duration: 6.4 };
    case 'robotics':
      return { x: [3, -2, 3], y: [-4, 4, -4], duration: 5.6 };
    case 'electronics':
      return { x: [-2, 2, -2], y: [4, -5, 4], duration: 6.2 };
    case 'iot':
      return { x: [2, -2, 2], y: [4, -4, 4], duration: 5.9 };
    default:
      return { x: [0, 0, 0], y: [-4, 4, -4], duration: 6 };
  }
}
