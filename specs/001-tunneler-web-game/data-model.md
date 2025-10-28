# Data Model: Tunneler Web Game

**Date**: October 28, 2025  
**Feature**: Tunneler Web Game  
**Phase**: 1 - Data Design

## Core Game Entities

### Tank Entity

```typescript
interface Tank {
  // Identity & Position
  id: TankId;                    // 'player1' | 'player2'
  position: Vector2D;            // Current x,y coordinates on battlefield grid
  direction: Direction;          // Current facing direction for movement and shooting
  
  // Resources (from clarifications: medium balanced values)
  health: {
    current: number;             // Current health points (0-5)
    maximum: number;             // Maximum health: 5 hits
  };
  fuel: {
    current: number;             // Current fuel level (0-200)  
    maximum: number;             // Maximum fuel: 200 units
  };
  ammunition: {
    current: number;             // Current ammo count (0-20)
    maximum: number;             // Maximum ammunition: 20 rounds
  };
  
  // State Management
  movementState: MovementState;  // 'stationary' | 'moving' | 'digging'
  baseLocation: Vector2D;        // Reference to player's home base coordinates
  isAlive: boolean;              // Tank destruction state
  lastAction: Timestamp;         // For radar detection rules
}

type TankId = 'player1' | 'player2';
type Direction = 'up' | 'down' | 'left' | 'right';  
type MovementState = 'stationary' | 'moving' | 'digging';
```

### Battlefield Map Entity

```typescript
interface BattlefieldMap {
  // Dimensions (from clarifications: 40x30 default, configurable)
  width: number;                 // Default: 40 cells, configurable
  height: number;                // Default: 30 cells, configurable
  
  // Grid Structure
  terrain: TerrainCell[][];      // 2D array of terrain cells [x][y]
  
  // Player Bases
  player1Base: BaseArea;         // Player 1 starting area and resupply zone
  player2Base: BaseArea;         // Player 2 starting area and resupply zone
  
  // Tunnel Network
  tunnelNetwork: TunnelConnection[]; // Connected tunnel segments for pathfinding
}

interface TerrainCell {
  type: TerrainType;            // Current cell state
  position: Vector2D;           // Grid coordinates
  diggedBy?: TankId;            // Which player dug this tunnel (if applicable)
}

type TerrainType = 'solid_earth' | 'empty_space' | 'base_area';

interface BaseArea {
  position: Vector2D;           // Base center coordinates
  bounds: Rectangle;            // Base area boundaries for collision detection
  owner: TankId;                // Which player owns this base
}

interface TunnelConnection {
  from: Vector2D;               // Start coordinate
  to: Vector2D;                 // End coordinate  
  accessibleBy: TankId[];       // Which players can traverse this connection
}
```

### Projectile Entity

```typescript
interface Projectile {
  // Identity & Physics
  id: ProjectileId;             // Unique identifier
  position: Vector2D;           // Current position (may be between grid cells)
  trajectory: Vector2D;         // Direction and speed vector
  
  // Combat Properties
  damage: number;               // Damage dealt on hit (typically 1)
  firedBy: TankId;              // Which player fired this projectile
  
  // State Management
  isActive: boolean;            // Whether projectile is still traveling
  createdAt: Timestamp;         // For cleanup and physics calculations
}

type ProjectileId = string;     // UUID or incremental identifier
```

### Radar System Entity

```typescript
interface RadarSystem {
  // Owner & Display
  owner: TankId;                // Which player this radar belongs to
  
  // Navigation Data (from clarifications: minimap for navigation only)
  playerPosition: Vector2D;     // Owner's current position
  baseLocation: Vector2D;       // Owner's base position
  tunnelNetwork: Vector2D[];    // Coordinates of all tunnels dug by owner
  
  // View Configuration
  scale: number;                // Zoom level for minimap display
  centerPosition: Vector2D;     // Center point of minimap view
}
```

### Game Session Entity

```typescript
interface GameSession {
  // Session Management
  id: SessionId;                // Unique session identifier
  state: GameState;             // Current game phase
  
  // Match Configuration
  matchConfig: MatchConfig;     // Game rules and settings
  
  // Round Management  
  currentRound: number;         // Current round number (1-based)
  scores: PlayerScores;         // Win/loss tracking across rounds
  
  // Active Game State
  battlefield: BattlefieldMap;  // Current map state
  tanks: Tank[];                // Active player tanks
  projectiles: Projectile[];    // Active projectiles in flight
  
  // Timing
  startTime: Timestamp;         // Match start time
  lastUpdateTime: Timestamp;    // Last game state update
}

type GameState = 'waiting' | 'active' | 'paused' | 'ended' | 'draw';
type SessionId = string;

interface MatchConfig {
  mapSize: { width: number; height: number }; // Configurable battlefield dimensions
  roundLimit?: number;          // Optional maximum rounds (default: single match)
  timeLimit?: number;           // Optional time limit per round (milliseconds)
}

interface PlayerScores {
  player1: number;              // Player 1 wins
  player2: number;              // Player 2 wins  
  draws: number;                // Draw/tie rounds
}
```

## Utility Types

### Common Types

```typescript
interface Vector2D {
  x: number;                    // X coordinate (grid or pixel-based)
  y: number;                    // Y coordinate (grid or pixel-based)
}

interface Rectangle {
  x: number;                    // Top-left X coordinate
  y: number;                    // Top-left Y coordinate
  width: number;                // Rectangle width
  height: number;               // Rectangle height  
}

type Timestamp = number;        // Milliseconds since epoch
```

## Validation Rules

### Resource Management Rules

```typescript
// Tank resource constraints (from clarifications)
const RESOURCE_LIMITS = {
  HEALTH_MAX: 5,               // Maximum 5 hits before destruction
  FUEL_MAX: 200,               // Maximum 200 fuel units
  AMMUNITION_MAX: 20,          // Maximum 20 rounds
} as const;

// Resource consumption rates
const CONSUMPTION_RATES = {
  FUEL_PER_DIG: 2,            // Fuel consumed when digging new tunnel
  FUEL_PER_MOVE: 1,           // Fuel consumed when moving through existing tunnel  
  AMMO_PER_SHOT: 1,           // Ammunition consumed per projectile fired
} as const;
```

### Movement Validation

```typescript
// Valid movement directions (from spec: four cardinal directions)
const VALID_DIRECTIONS = ['up', 'down', 'left', 'right'] as const;

// Movement validation rules
function validateMovement(tank: Tank, newPosition: Vector2D, battlefield: BattlefieldMap): boolean {
  // Check bounds
  if (newPosition.x < 0 || newPosition.x >= battlefield.width ||
      newPosition.y < 0 || newPosition.y >= battlefield.height) {
    return false;
  }
  
  // Check fuel availability for digging vs moving
  const targetCell = battlefield.terrain[newPosition.x][newPosition.y];
  const fuelRequired = targetCell.type === 'solid_earth' ? 
    CONSUMPTION_RATES.FUEL_PER_DIG : CONSUMPTION_RATES.FUEL_PER_MOVE;
    
  return tank.fuel.current >= fuelRequired;
}
```

### Combat Validation

```typescript
// Simultaneous action resolution (from clarifications: draw on mutual destruction)
function resolveCombatAction(tank1Damage: number, tank2Damage: number, 
                           tank1Health: number, tank2Health: number): GameState {
  const tank1Dies = (tank1Health - tank1Damage) <= 0;
  const tank2Dies = (tank2Health - tank2Damage) <= 0;
  
  if (tank1Dies && tank2Dies) {
    return 'draw';              // Simultaneous destruction -> tie round
  } else if (tank1Dies) {
    return 'ended';             // Player 2 wins
  } else if (tank2Dies) {
    return 'ended';             // Player 1 wins  
  } else {
    return 'active';            // Game continues
  }
}
```

## State Transitions

### Tank State Machine

```
[Spawned] -> [Active] -> [Destroyed]
    |          |
    |          v
    |      [Immobilized] (fuel = 0)
    |          |
    |          v
    |      [Resupplying] (at base)
    |          |
    v          v
[Active] <- [Active]
```

### Game Session State Machine  

```
[Waiting] -> [Active] -> [Ended]
               |           |
               v           v  
           [Paused] -> [Active]
               |
               v
           [Draw] -> [New Round] -> [Active]
```

This data model provides type-safe, validated game state management aligned with the clarified requirements and supports all specified gameplay mechanics including resource management, combat resolution, and configurable battlefield dimensions.