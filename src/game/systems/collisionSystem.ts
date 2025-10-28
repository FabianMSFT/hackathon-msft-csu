/**
 * Collision Detection System
 * Handles all collision checks in the game
 */

import type { Tank, Projectile, BattlefieldMap, Vector2D } from '../entities/types';
import { getTankGridPosition } from '../entities/tank';
import { getProjectileGridPosition } from '../entities/projectile';
import { distanceBetween } from '../utils/math';

export interface CollisionResult {
    hasCollision: boolean;
    collisionType?: 'terrain' | 'tank' | 'boundary' | 'projectile';
    position?: Vector2D;
}

export function checkTankTerrainCollision(
    tank: Tank,
    newPosition: Vector2D,
    battlefield: BattlefieldMap
): CollisionResult {
    const gridX = Math.floor(newPosition.x);
    const gridY = Math.floor(newPosition.y);

    // Check bounds
    if (gridX < 0 || gridX >= battlefield.width || gridY < 0 || gridY >= battlefield.height) {
        return {
            hasCollision: true,
            collisionType: 'boundary',
            position: newPosition,
        };
    }

    return {
        hasCollision: false,
    };
}

export function checkTankCollision(tank1: Tank, tank2: Tank): boolean {
    const pos1 = getTankGridPosition(tank1);
    const pos2 = getTankGridPosition(tank2);
    
    // Tanks collide if they're in the same grid cell
    return pos1.x === pos2.x && pos1.y === pos2.y;
}

export function checkProjectileTankCollision(projectile: Projectile, tank: Tank): boolean {
    // Don't collide with the tank that fired it
    if (projectile.firedBy === tank.id) {
        return false;
    }

    const projPos = getProjectileGridPosition(projectile);
    const tankPos = getTankGridPosition(tank);
    
    // Check if projectile is in the same grid cell as tank
    return projPos.x === tankPos.x && projPos.y === tankPos.y;
}

export function checkProjectileTerrainCollision(
    projectile: Projectile,
    battlefield: BattlefieldMap
): CollisionResult {
    const gridPos = getProjectileGridPosition(projectile);

    // Check bounds
    if (gridPos.x < 0 || gridPos.x >= battlefield.width || 
        gridPos.y < 0 || gridPos.y >= battlefield.height) {
        return {
            hasCollision: true,
            collisionType: 'boundary',
            position: gridPos,
        };
    }

    // Check terrain
    const cell = battlefield.terrain[gridPos.x][gridPos.y];
    if (cell.type === 'solid_earth') {
        return {
            hasCollision: true,
            collisionType: 'terrain',
            position: gridPos,
        };
    }

    return {
        hasCollision: false,
    };
}

export function findProjectileCollisions(
    projectile: Projectile,
    tanks: Tank[],
    battlefield: BattlefieldMap
): { tank?: Tank; terrain: boolean } {
    // Check tank collisions first
    for (const tank of tanks) {
        if (tank.isAlive && checkProjectileTankCollision(projectile, tank)) {
            return { tank, terrain: false };
        }
    }

    // Check terrain collision
    const terrainCollision = checkProjectileTerrainCollision(projectile, battlefield);
    return { terrain: terrainCollision.hasCollision };
}
