/**
 * Projectile Entity Implementation
 * Represents a fired projectile traveling through tunnels
 */

import type { Projectile, TankId, Vector2D, Direction } from './types';
import { generateId, directionToVector, addVectors, scaleVector } from '../utils/math';
import { GAME_MECHANICS } from '../../core/config/constants';

export function createProjectile(
    position: Vector2D,
    direction: Direction,
    firedBy: TankId
): Projectile {
    const trajectory = directionToVector(direction);
    
    return {
        id: generateId(),
        position: { ...position },
        trajectory: scaleVector(trajectory, GAME_MECHANICS.PROJECTILE_SPEED),
        damage: GAME_MECHANICS.PROJECTILE_DAMAGE,
        firedBy,
        isActive: true,
        createdAt: Date.now(),
    };
}

export function updateProjectilePosition(projectile: Projectile, deltaTime: number): void {
    // Move projectile along its trajectory
    const movement = scaleVector(projectile.trajectory, deltaTime * 60); // Normalize for 60 FPS
    projectile.position.x += movement.x;
    projectile.position.y += movement.y;
}

export function deactivateProjectile(projectile: Projectile): void {
    projectile.isActive = false;
}

export function getProjectileGridPosition(projectile: Projectile): Vector2D {
    return {
        x: Math.floor(projectile.position.x),
        y: Math.floor(projectile.position.y),
    };
}

export function isProjectileOutOfBounds(projectile: Projectile, width: number, height: number): boolean {
    const gridPos = getProjectileGridPosition(projectile);
    return gridPos.x < 0 || gridPos.x >= width || gridPos.y < 0 || gridPos.y >= height;
}
