# Game Engine API Contracts

**Date**: October 28, 2025  
**Feature**: Tunneler Web Game  
**Phase**: 1 - API Design  

## Game Engine Interface

Since this is a local multiplayer web game, these are internal API contracts for the game engine modules rather than REST endpoints.

### Core Game Actions

```typescript
// Main Game Engine Contract
interface GameEngine {
  // Session Management
  startNewGame(config?: MatchConfig): Promise<GameSession>;
  pauseGame(): Promise<void>;
  resumeGame(): Promise<void>;
  endGame(): Promise<GameResults>;
  
  // Player Actions (from functional requirements)
  movePlayer(playerId: TankId, direction: Direction): Promise<MoveResult>;
  fireProjectile(playerId: TankId): Promise<FireResult>;
  
  // State Queries
  getGameState(): GameSession;
  getPlayerState(playerId: TankId): Tank;
  getBattlefield(): BattlefieldMap;
}

// Action Results
interface MoveResult {
  success: boolean;
  newPosition?: Vector2D;
  fuelConsumed: number;
  terrainModified?: TerrainCell; // If digging occurred
  error?: string;
}

interface FireResult {
  success: boolean;
  projectileId?: ProjectileId;
  trajectoryPath?: Vector2D[];
  ammoConsumed: number;
  error?: string;
}

interface GameResults {
  winner?: TankId;
  isDraw: boolean;
  matchDuration: number;
  finalScores: PlayerScores;
  matchStats: MatchStatistics;
}
```

### Input System Contract

```typescript
// Input Handling (from clarifications: WASD+Q, IJKL+U)
interface InputSystem {
  // Control Registration
  registerControls(): void;
  unregisterControls(): void;
  
  // Input State
  getPlayerInput(playerId: TankId): PlayerInput;
  isActionPressed(playerId: TankId, action: GameAction): boolean;
}

interface PlayerInput {
  movement: {
    up: boolean;
    down: boolean; 
    left: boolean;
    right: boolean;
  };
  actions: {
    fire: boolean;
  };
  timestamp: Timestamp;
}

type GameAction = 'move_up' | 'move_down' | 'move_left' | 'move_right' | 'fire';

// Control Mappings (from clarifications)
const PLAYER_CONTROLS: Record<TankId, Record<GameAction, string>> = {
  player1: {
    move_up: 'KeyW',
    move_down: 'KeyS', 
    move_left: 'KeyA',
    move_right: 'KeyD',
    fire: 'KeyQ'
  },
  player2: {
    move_up: 'KeyI',
    move_down: 'KeyK',
    move_left: 'KeyJ', 
    move_right: 'KeyL',
    fire: 'KeyU'
  }
};
```

### Rendering System Contract

```typescript
// Graphics Rendering (PixiJS-based)
interface RenderSystem {
  // Initialization
  initialize(containerElement: HTMLElement): Promise<void>;
  setViewportSize(width: number, height: number): void;
  
  // Splitscreen Management
  createSplitscreen(player1Viewport: Rectangle, player2Viewport: Rectangle): void;
  updatePlayerView(playerId: TankId, centerPosition: Vector2D): void;
  
  // Scene Rendering
  renderBattlefield(battlefield: BattlefieldMap): void;
  renderTank(tank: Tank, viewport: TankId): void;
  renderProjectiles(projectiles: Projectile[], viewport: TankId): void;
  renderExplosion(position: Vector2D, viewport: TankId): void;
  
  // UI Overlays
  renderPlayerHUD(playerId: TankId, tank: Tank): void;
  renderRadar(radarData: RadarSystem): void;
  
  // Performance
  setTargetFPS(fps: number): void;
  getCurrentFPS(): number;
}

// Viewport Configuration
interface ViewportConfig {
  player1: Rectangle;
  player2: Rectangle;
  hudAreas: {
    player1: Rectangle;
    player2: Rectangle;
  };
}
```

### Collision Detection Contract

```typescript
// Physics & Collision System
interface CollisionSystem {
  // Collision Detection
  checkTankCollision(tank: Tank, newPosition: Vector2D): CollisionResult;
  checkProjectileCollision(projectile: Projectile): CollisionResult;
  checkTankProjectileCollision(tank: Tank, projectile: Projectile): boolean;
  
  // Terrain Modification
  digTunnel(position: Vector2D, digger: TankId): TerrainModification;
  isPositionTraversable(position: Vector2D, battlefield: BattlefieldMap): boolean;
}

interface CollisionResult {
  hasCollision: boolean;
  collisionType?: 'terrain' | 'tank' | 'boundary' | 'projectile';
  collisionPosition?: Vector2D;
  affectedEntities?: (Tank | Projectile)[];
}

interface TerrainModification {
  success: boolean;
  previousType: TerrainType;
  newType: TerrainType;
  position: Vector2D;
  fuelCost: number;
}
```

### Resource Management Contract

```typescript
// Resource Management System
interface ResourceManager {
  // Resource Operations
  consumeFuel(tank: Tank, amount: number): ResourceUpdateResult;
  consumeAmmo(tank: Tank, amount: number): ResourceUpdateResult;
  takeDamage(tank: Tank, damage: number): ResourceUpdateResult;
  
  // Base Resupply (from FR-012: automatic replenishment at base)
  resupplyAtBase(tank: Tank): ResourceUpdateResult;
  isAtBase(tank: Tank): boolean;
  
  // Resource Validation
  canPerformAction(tank: Tank, action: GameAction): boolean;
  getResourceStatus(tank: Tank): ResourceStatus;
}

interface ResourceUpdateResult {
  success: boolean;
  previousValue: number;
  newValue: number;
  resourceType: 'fuel' | 'ammunition' | 'health';
  tankDestroyed?: boolean; // If health reached 0
}

interface ResourceStatus {
  fuel: { current: number; maximum: number; percentage: number };
  ammunition: { current: number; maximum: number; percentage: number };
  health: { current: number; maximum: number; percentage: number };
  isHealthCritical: boolean;
  isLowOnFuel: boolean;
  isLowOnAmmo: boolean;
}
```

### Game Loop Contract

```typescript
// Main Game Loop System
interface GameLoop {
  // Loop Management
  start(): void;
  stop(): void;
  pause(): void;
  resume(): void;
  
  // Frame Processing (targeting 60 FPS from technical context)
  update(deltaTime: number): void;
  render(): void;
  
  // Performance Monitoring
  getFrameRate(): number;
  getFrameTime(): number;
  isRunning(): boolean;
}

// Frame Update Pipeline
interface FrameUpdate {
  // Input Processing (<50ms requirement)
  processInput(): void;
  
  // Game State Updates
  updateTankPositions(): void;
  updateProjectileMovement(): void;
  processCollisions(): void;
  updateResources(): void;
  
  // Victory Condition Checks
  checkWinConditions(): GameState;
  
  // Rendering (60 FPS requirement)  
  renderFrame(): void;
}
```

### Audio System Contract

```typescript
// Audio Management (optional but enhances experience per assumptions)
interface AudioSystem {
  // Audio Loading
  loadSounds(soundPack: SoundPack): Promise<void>;
  
  // Game Audio Events
  playMovementSound(tank: Tank): void;
  playDiggingSound(position: Vector2D): void;
  playShootingSound(tank: Tank): void;
  playExplosionSound(position: Vector2D): void;
  playResupplySound(tank: Tank): void;
  
  // Audio Configuration
  setMasterVolume(volume: number): void;
  mute(): void;
  unmute(): void;
}

interface SoundPack {
  movement: AudioBuffer;
  digging: AudioBuffer;
  shooting: AudioBuffer;
  explosion: AudioBuffer;
  resupply: AudioBuffer;
}
```

## Error Handling Contracts

```typescript
// Error Types for Game Actions
type GameError = 
  | 'insufficient_fuel'
  | 'insufficient_ammo' 
  | 'invalid_position'
  | 'tank_destroyed'
  | 'game_not_active'
  | 'invalid_player'
  | 'collision_detected'
  | 'out_of_bounds';

// Error Response Interface
interface GameErrorResponse {
  error: GameError;
  message: string;
  context?: {
    playerId?: TankId;
    position?: Vector2D;
    resourceType?: string;
    currentValue?: number;
    requiredValue?: number;
  };
}
```

## Performance Contracts

```typescript
// Performance Monitoring (meeting success criteria)
interface PerformanceMonitor {
  // Frame Rate Tracking (SC-002: maintain 60+ FPS)
  trackFrameRate(): number;
  
  // Input Latency (SC-002: <50ms input response)
  measureInputLatency(playerId: TankId, action: GameAction): number;
  
  // Collision Detection Performance (SC-005: <100ms collision detection)
  measureCollisionDetectionTime(): number;
  
  // Memory Usage
  getMemoryUsage(): MemoryStats;
}

interface MemoryStats {
  gameObjects: number;
  activeProjectiles: number;
  terrainCells: number;
  totalMemoryMB: number;
}
```

These contracts define the internal API boundaries between game systems, ensuring type safety and clear separation of concerns while meeting all performance requirements specified in the success criteria.