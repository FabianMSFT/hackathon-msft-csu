/**
 * Math utilities and Vector2D operations
 */

import type { Vector2D, Direction } from '../entities/types';

export function createVector(x: number, y: number): Vector2D {
    return { x, y };
}

export function addVectors(a: Vector2D, b: Vector2D): Vector2D {
    return { x: a.x + b.x, y: a.y + b.y };
}

export function subtractVectors(a: Vector2D, b: Vector2D): Vector2D {
    return { x: a.x - b.x, y: a.y - b.y };
}

export function scaleVector(v: Vector2D, scale: number): Vector2D {
    return { x: v.x * scale, y: v.y * scale };
}

export function distanceBetween(a: Vector2D, b: Vector2D): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
}

export function directionToVector(direction: Direction): Vector2D {
    switch (direction) {
        case 'up':
            return { x: 0, y: -1 };
        case 'down':
            return { x: 0, y: 1 };
        case 'left':
            return { x: -1, y: 0 };
        case 'right':
            return { x: 1, y: 0 };
    }
}

export function vectorsEqual(a: Vector2D, b: Vector2D): boolean {
    return a.x === b.x && a.y === b.y;
}

export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
