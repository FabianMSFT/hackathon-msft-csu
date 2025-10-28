/**
 * Game constants and configuration
 * Based on clarified requirements from spec.md
 */

// Resource limits (from clarifications: medium balanced values)
export const RESOURCE_LIMITS = {
    HEALTH_MAX: 5,          // Maximum 5 hits before destruction
    FUEL_MAX: 200,          // Maximum 200 fuel units
    AMMUNITION_MAX: 20,     // Maximum 20 rounds
} as const;

// Resource consumption rates
export const CONSUMPTION_RATES = {
    FUEL_PER_DIG: 2,        // Fuel consumed when digging new tunnel
    FUEL_PER_MOVE: 1,       // Fuel consumed when moving through existing tunnel
    AMMO_PER_SHOT: 1,       // Ammunition consumed per projectile fired
} as const;

// Map configuration (from clarifications: 40x30 default, configurable)
export const MAP_CONFIG = {
    DEFAULT_WIDTH: 40,      // Default map width in cells
    DEFAULT_HEIGHT: 30,     // Default map height in cells
    MIN_WIDTH: 20,          // Minimum map width
    MIN_HEIGHT: 15,         // Minimum map height
    MAX_WIDTH: 80,          // Maximum map width
    MAX_HEIGHT: 60,         // Maximum map height
} as const;

// Player controls (from clarifications)
export const PLAYER_CONTROLS = {
    player1: {
        up: 'KeyW',
        down: 'KeyS',
        left: 'KeyA',
        right: 'KeyD',
        fire: 'KeyQ',
    },
    player2: {
        up: 'KeyI',
        down: 'KeyK',
        left: 'KeyJ',
        right: 'KeyL',
        fire: 'KeyU',
    },
} as const;

// Performance targets (from technical context)
export const PERFORMANCE_TARGETS = {
    TARGET_FPS: 60,                 // Target frame rate
    MAX_FRAME_TIME: 16.67,          // Max ms per frame for 60 FPS
    INPUT_RESPONSE_TIME: 50,        // Max ms for input response
    COLLISION_DETECT_TIME: 100,     // Max ms for collision detection
} as const;

// Game mechanics
export const GAME_MECHANICS = {
    PROJECTILE_SPEED: 0.5,          // Projectile travel speed (cells per frame)
    PROJECTILE_DAMAGE: 1,           // Damage per projectile hit
    TANK_SPEED: 0.1,                // Tank movement speed
    BASE_SIZE: 3,                   // Base area size in cells
} as const;

// Rendering configuration
export const RENDERING_CONFIG = {
    CELL_SIZE: 20,                  // Size of each terrain cell in pixels
    SPLITSCREEN_PADDING: 10,        // Padding between splitscreen views
    MIN_VIEWPORT_WIDTH: 1024,       // Minimum viewport width
    MIN_VIEWPORT_HEIGHT: 768,       // Minimum viewport height
} as const;

// Colors (classic Tunneler style)
export const COLORS = {
    BACKGROUND: 0x000000,           // Black background
    SOLID_EARTH: 0x8B4513,          // Brown earth
    TUNNEL: 0x000000,               // Black tunnel
    PLAYER1_TANK: 0x00FF00,         // Green tank
    PLAYER2_TANK: 0xFF0000,         // Red tank
    PLAYER1_BASE: 0x004400,         // Dark green base
    PLAYER2_BASE: 0x440000,         // Dark red base
    PROJECTILE: 0xFFFF00,           // Yellow projectile
    HUD_TEXT: 0xFFFFFF,             // White text
} as const;
