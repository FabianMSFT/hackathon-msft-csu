/**
 * Terrain Manager Component
 * Handles terrain state and modifications
 */

import type { BattlefieldMap, TankId, TerrainType, Vector2D } from '../entities/types';
import * as BattlefieldMapOps from '../entities/battlefieldMap';

export class TerrainManager {
    private battlefield: BattlefieldMap;

    constructor(width?: number, height?: number) {
        this.battlefield = BattlefieldMapOps.createBattlefield(width, height);
    }

    getBattlefield(): BattlefieldMap {
        return this.battlefield;
    }

    digAt(position: Vector2D, digger: TankId): boolean {
        return BattlefieldMapOps.digTunnel(this.battlefield, position.x, position.y, digger);
    }

    isTraversable(position: Vector2D): boolean {
        return BattlefieldMapOps.isPositionTraversable(this.battlefield, position.x, position.y);
    }

    isSolidEarth(position: Vector2D): boolean {
        const cell = BattlefieldMapOps.getTerrainAt(this.battlefield, position.x, position.y);
        return cell?.type === 'solid_earth';
    }

    isInBounds(position: Vector2D): boolean {
        return BattlefieldMapOps.isPositionInBounds(this.battlefield, position.x, position.y);
    }

    isInBase(position: Vector2D, owner: TankId): boolean {
        return BattlefieldMapOps.isPositionInBase(this.battlefield, position, owner);
    }

    getSpawnPosition(playerId: TankId): Vector2D {
        const base = playerId === 'player1' ? 
            this.battlefield.player1Base : 
            this.battlefield.player2Base;
        return { ...base.position };
    }

    getBaseLocation(playerId: TankId): Vector2D {
        const base = playerId === 'player1' ? 
            this.battlefield.player1Base : 
            this.battlefield.player2Base;
        return { ...base.position };
    }

    reset(width?: number, height?: number): void {
        this.battlefield = BattlefieldMapOps.createBattlefield(width, height);
    }
}
