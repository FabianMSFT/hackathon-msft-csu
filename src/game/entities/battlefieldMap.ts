/**
 * Battlefield Map Entity Implementation
 * Manages the terrain grid and base locations
 */

import type { BattlefieldMap, TerrainCell, BaseArea, TankId, TerrainType, Vector2D } from './types';
import { MAP_CONFIG, GAME_MECHANICS } from '../../core/config/constants';

export function createBattlefield(width?: number, height?: number): BattlefieldMap {
    const mapWidth = width || MAP_CONFIG.DEFAULT_WIDTH;
    const mapHeight = height || MAP_CONFIG.DEFAULT_HEIGHT;

    // Initialize terrain grid with solid earth
    const terrain: TerrainCell[][] = [];
    for (let x = 0; x < mapWidth; x++) {
        terrain[x] = [];
        for (let y = 0; y < mapHeight; y++) {
            terrain[x][y] = {
                type: 'solid_earth',
                position: { x, y },
            };
        }
    }

    // Create player bases at opposite corners
    const baseSize = GAME_MECHANICS.BASE_SIZE;
    
    const player1Base: BaseArea = {
        position: { x: baseSize, y: baseSize },
        bounds: {
            x: 0,
            y: 0,
            width: baseSize * 2,
            height: baseSize * 2,
        },
        owner: 'player1',
    };

    const player2Base: BaseArea = {
        position: { x: mapWidth - baseSize, y: mapHeight - baseSize },
        bounds: {
            x: mapWidth - baseSize * 2,
            y: mapHeight - baseSize * 2,
            width: baseSize * 2,
            height: baseSize * 2,
        },
        owner: 'player2',
    };

    // Clear terrain for player 1 base
    for (let x = 0; x < baseSize * 2; x++) {
        for (let y = 0; y < baseSize * 2; y++) {
            terrain[x][y] = {
                type: 'base_area',
                position: { x, y },
                diggedBy: 'player1',
            };
        }
    }

    // Clear terrain for player 2 base
    for (let x = mapWidth - baseSize * 2; x < mapWidth; x++) {
        for (let y = mapHeight - baseSize * 2; y < mapHeight; y++) {
            terrain[x][y] = {
                type: 'base_area',
                position: { x, y },
                diggedBy: 'player2',
            };
        }
    }

    return {
        width: mapWidth,
        height: mapHeight,
        terrain,
        player1Base,
        player2Base,
    };
}

export function getTerrainAt(battlefield: BattlefieldMap, x: number, y: number): TerrainCell | null {
    const gridX = Math.floor(x);
    const gridY = Math.floor(y);
    
    if (gridX < 0 || gridX >= battlefield.width || gridY < 0 || gridY >= battlefield.height) {
        return null;
    }
    
    return battlefield.terrain[gridX][gridY];
}

export function setTerrainAt(battlefield: BattlefieldMap, x: number, y: number, type: TerrainType, digger?: TankId): boolean {
    const gridX = Math.floor(x);
    const gridY = Math.floor(y);
    
    if (gridX < 0 || gridX >= battlefield.width || gridY < 0 || gridY >= battlefield.height) {
        return false;
    }
    
    battlefield.terrain[gridX][gridY] = {
        type,
        position: { x: gridX, y: gridY },
        diggedBy: digger,
    };
    
    return true;
}

export function digTunnel(battlefield: BattlefieldMap, x: number, y: number, digger: TankId): boolean {
    const cell = getTerrainAt(battlefield, x, y);
    
    if (!cell) return false;
    
    // Can only dig through solid earth
    if (cell.type === 'solid_earth') {
        return setTerrainAt(battlefield, x, y, 'empty_space', digger);
    }
    
    return false;
}

export function isPositionInBounds(battlefield: BattlefieldMap, x: number, y: number): boolean {
    const gridX = Math.floor(x);
    const gridY = Math.floor(y);
    return gridX >= 0 && gridX < battlefield.width && gridY >= 0 && gridY < battlefield.height;
}

export function isPositionTraversable(battlefield: BattlefieldMap, x: number, y: number): boolean {
    const cell = getTerrainAt(battlefield, x, y);
    if (!cell) return false;
    
    // Can move through empty space and base areas
    return cell.type === 'empty_space' || cell.type === 'base_area';
}

export function isPositionInBase(battlefield: BattlefieldMap, position: Vector2D, owner: TankId): boolean {
    const base = owner === 'player1' ? battlefield.player1Base : battlefield.player2Base;
    const gridX = Math.floor(position.x);
    const gridY = Math.floor(position.y);
    
    return gridX >= base.bounds.x &&
           gridX < base.bounds.x + base.bounds.width &&
           gridY >= base.bounds.y &&
           gridY < base.bounds.y + base.bounds.height;
}
