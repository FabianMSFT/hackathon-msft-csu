/**
 * Core TypeScript interfaces and types for Tunneler Web Game
 * Based on data-model.md specifications
 */

export type TankId = 'player1' | 'player2';
export type Direction = 'up' | 'down' | 'left' | 'right';
export type MovementState = 'stationary' | 'moving' | 'digging';
export type TerrainType = 'solid_earth' | 'empty_space' | 'base_area';
export type GameState = 'waiting' | 'active' | 'paused' | 'ended' | 'draw';

export interface Vector2D {
    x: number;
    y: number;
}

export interface Rectangle {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface ResourceLevel {
    current: number;
    maximum: number;
}

export interface Tank {
    id: TankId;
    position: Vector2D;
    direction: Direction;
    health: ResourceLevel;
    fuel: ResourceLevel;
    ammunition: ResourceLevel;
    movementState: MovementState;
    baseLocation: Vector2D;
    isAlive: boolean;
    lastAction: number;
}

export interface TerrainCell {
    type: TerrainType;
    position: Vector2D;
    diggedBy?: TankId;
}

export interface BaseArea {
    position: Vector2D;
    bounds: Rectangle;
    owner: TankId;
}

export interface BattlefieldMap {
    width: number;
    height: number;
    terrain: TerrainCell[][];
    player1Base: BaseArea;
    player2Base: BaseArea;
}

export interface Projectile {
    id: string;
    position: Vector2D;
    trajectory: Vector2D;
    damage: number;
    firedBy: TankId;
    isActive: boolean;
    createdAt: number;
}

export interface GameSession {
    id: string;
    state: GameState;
    battlefield: BattlefieldMap | null;
    tanks: Tank[];
    projectiles: Projectile[];
    currentRound: number;
    scores: {
        player1: number;
        player2: number;
        draws: number;
    };
    startTime: number;
    lastUpdateTime: number;
}

export interface PlayerInput {
    movement: {
        up: boolean;
        down: boolean;
        left: boolean;
        right: boolean;
    };
    actions: {
        fire: boolean;
    };
    timestamp: number;
}
