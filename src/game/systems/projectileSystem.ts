/**
 * Projectile Physics System
 * Handles projectile movement and lifecycle
 */

import type { Projectile, Tank, BattlefieldMap } from '../entities/types';
import { updateProjectilePosition, deactivateProjectile, isProjectileOutOfBounds } from '../entities/projectile';
import { findProjectileCollisions } from './collisionSystem';
import { takeDamage } from '../entities/tank';

export class ProjectileSystem {
    private projectiles: Projectile[] = [];

    addProjectile(projectile: Projectile): void {
        this.projectiles.push(projectile);
    }

    getProjectiles(): Projectile[] {
        return this.projectiles.filter(p => p.isActive);
    }

    getAllProjectiles(): Projectile[] {
        return this.projectiles;
    }

    update(deltaTime: number, tanks: Tank[], battlefield: BattlefieldMap): void {
        for (const projectile of this.projectiles) {
            if (!projectile.isActive) continue;

            // Update position
            updateProjectilePosition(projectile, deltaTime);

            // Check for out of bounds
            if (isProjectileOutOfBounds(projectile, battlefield.width, battlefield.height)) {
                deactivateProjectile(projectile);
                continue;
            }

            // Check collisions
            const collision = findProjectileCollisions(projectile, tanks, battlefield);

            if (collision.tank) {
                // Hit a tank
                takeDamage(collision.tank, projectile.damage);
                deactivateProjectile(projectile);
                console.log(`Projectile hit ${collision.tank.id}! Health: ${collision.tank.health.current}`);
            } else if (collision.terrain) {
                // Hit terrain
                deactivateProjectile(projectile);
            }
        }

        // Clean up old inactive projectiles
        this.cleanup();
    }

    clear(): void {
        this.projectiles = [];
    }

    private cleanup(): void {
        const now = Date.now();
        // Remove projectiles that have been inactive for more than 1 second
        this.projectiles = this.projectiles.filter(p => {
            return p.isActive || (now - p.createdAt < 1000);
        });
    }
}
