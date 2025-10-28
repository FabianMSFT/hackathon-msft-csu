/**
 * Tank Entity Implementation
 * Represents a player-controlled tank with resources and state
 */

import type { Tank, TankId, Direction, Vector2D, MovementState, ResourceLevel } from './types';
import { RESOURCE_LIMITS } from '../../core/config/constants';
import { createVector } from '../utils/math';

export function createTank(id: TankId, spawnPosition: Vector2D, baseLocation: Vector2D): Tank {
    return {
        id,
        position: { ...spawnPosition },
        direction: id === 'player1' ? 'right' : 'left',
        health: {
            current: RESOURCE_LIMITS.HEALTH_MAX,
            maximum: RESOURCE_LIMITS.HEALTH_MAX,
        },
        fuel: {
            current: RESOURCE_LIMITS.FUEL_MAX,
            maximum: RESOURCE_LIMITS.FUEL_MAX,
        },
        ammunition: {
            current: RESOURCE_LIMITS.AMMUNITION_MAX,
            maximum: RESOURCE_LIMITS.AMMUNITION_MAX,
        },
        movementState: 'stationary',
        baseLocation: { ...baseLocation },
        isAlive: true,
        lastAction: Date.now(),
    };
}

export function updateTankPosition(tank: Tank, newPosition: Vector2D): void {
    tank.position.x = newPosition.x;
    tank.position.y = newPosition.y;
    tank.lastAction = Date.now();
}

export function setTankDirection(tank: Tank, direction: Direction): void {
    tank.direction = direction;
}

export function setTankMovementState(tank: Tank, state: MovementState): void {
    tank.movementState = state;
}

export function consumeFuel(tank: Tank, amount: number): boolean {
    if (tank.fuel.current >= amount) {
        tank.fuel.current -= amount;
        return true;
    }
    return false;
}

export function consumeAmmunition(tank: Tank, amount: number): boolean {
    if (tank.ammunition.current >= amount) {
        tank.ammunition.current -= amount;
        tank.lastAction = Date.now();
        return true;
    }
    return false;
}

export function takeDamage(tank: Tank, damage: number): void {
    tank.health.current = Math.max(0, tank.health.current - damage);
    if (tank.health.current === 0) {
        tank.isAlive = false;
    }
}

export function replenishResources(tank: Tank): void {
    tank.health.current = tank.health.maximum;
    tank.fuel.current = tank.fuel.maximum;
    tank.ammunition.current = tank.ammunition.maximum;
}

export function hasFuel(tank: Tank): boolean {
    return tank.fuel.current > 0;
}

export function hasAmmunition(tank: Tank): boolean {
    return tank.ammunition.current > 0;
}

export function isAtPosition(tank: Tank, position: Vector2D): boolean {
    return Math.floor(tank.position.x) === Math.floor(position.x) &&
           Math.floor(tank.position.y) === Math.floor(position.y);
}

export function getTankGridPosition(tank: Tank): Vector2D {
    return createVector(Math.floor(tank.position.x), Math.floor(tank.position.y));
}
