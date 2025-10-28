# Quickstart Guide: Tunneler Web Game

**Date**: October 28, 2025  
**Feature**: Tunneler Web Game  
**Phase**: 1 - Development Setup

## Prerequisites

- **Node.js**: Version 18+ with npm
- **Modern Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Development Environment**: VS Code recommended with TypeScript support
- **Display**: Minimum 1024x768 resolution for splitscreen testing

## Technology Stack Summary

- **Language**: TypeScript (strict mode)
- **Rendering**: PixiJS v8 with WebGL + Canvas fallback
- **Build System**: Vite  
- **Testing**: Jest + custom canvas utilities
- **Input**: Native browser keyboard events

## Quick Setup (5 minutes)

### 1. Project Initialization

```bash
# Create project directory
mkdir tunneler-web-game
cd tunneler-web-game

# Initialize package.json
npm init -y

# Install core dependencies  
npm install pixi.js@^8.0.0
npm install --save-dev vite typescript @types/node jest @types/jest

# Setup TypeScript
npm install --save-dev @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### 2. Configure Build System

Create `vite.config.ts`:
```typescript
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    sourcemap: true,
  },
  optimizeDeps: {
    include: ['pixi.js'],
  },
});
```

Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext", 
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "outDir": "dist",
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 3. Project Structure Setup

```bash
# Create directory structure
mkdir -p src/game/{entities,systems,components,utils}
mkdir -p src/ui/{screens,hud,controls}  
mkdir -p src/graphics/{renderer,assets,animations}
mkdir -p src/core/{gameloop,state,config}
mkdir -p tests/{unit,integration,performance}
mkdir -p public/assets

# Create main entry point
touch src/main.ts
touch public/index.html
```

### 4. Basic Game Shell

Create `public/index.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tunneler Web Game</title>
    <style>
        body { margin: 0; padding: 0; background: #000; overflow: hidden; }
        #game-container { width: 100vw; height: 100vh; }
    </style>
</head>
<body>
    <div id="game-container"></div>
    <script type="module" src="/src/main.ts"></script>
</body>
</html>
```

Create `src/main.ts`:
```typescript
import { Application } from 'pixi.js';
import { GameEngine } from './game/systems/GameEngine';

async function initializeGame(): Promise<void> {
    // Initialize PixiJS Application
    const app = new Application();
    await app.init({
        width: 1024,
        height: 768,
        backgroundColor: 0x222222,
        antialias: true,
    });

    // Mount to DOM
    const container = document.getElementById('game-container');
    if (!container) {
        throw new Error('Game container not found');
    }
    container.appendChild(app.canvas as HTMLCanvasElement);

    // Initialize game engine
    const gameEngine = new GameEngine(app);
    await gameEngine.initialize();
    
    console.log('Tunneler Web Game initialized successfully!');
}

// Start the game
initializeGame().catch(console.error);
```

### 5. Package Scripts

Update `package.json` scripts section:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit"
  }
}
```

## Development Workflow

### 1. Start Development Server

```bash
# Start Vite development server with hot reload
npm run dev

# Opens browser to http://localhost:3000
# Game will reload automatically on file changes
```

### 2. Core Development Loop

1. **Game Logic First**: Implement entities and systems in `src/game/`
2. **Test Early**: Write Jest tests for game mechanics in `tests/unit/`
3. **Visual Second**: Add PixiJS rendering after logic is tested
4. **Integration**: Test full gameplay scenarios in `tests/integration/`

### 3. Key Development Milestones

**Phase 1: Core Mechanics (Week 1)**
- [ ] Tank entity with movement validation
- [ ] Battlefield terrain system
- [ ] Basic collision detection
- [ ] Resource management (fuel, ammo, health)

**Phase 2: Graphics & Input (Week 2)** 
- [ ] PixiJS splitscreen renderer
- [ ] Dual-player input system (WASD+Q, IJKL+U)
- [ ] Tank and terrain sprites
- [ ] Projectile animations

**Phase 3: Gameplay (Week 3)**
- [ ] Tunnel digging mechanics
- [ ] Combat system with projectiles
- [ ] Base resupply functionality
- [ ] Victory/draw conditions

**Phase 4: Polish (Week 4)**
- [ ] Radar minimap system  
- [ ] Game session management
- [ ] Performance optimization
- [ ] Audio integration (optional)

## Testing Strategy

### Unit Testing Setup

Create `jest.config.js`:
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  testMatch: ['**/tests/**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/main.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
```

### Example Test Structure

Create `tests/unit/Tank.test.ts`:
```typescript
import { Tank } from '../../src/game/entities/Tank';
import { Direction } from '../../src/game/types';

describe('Tank Entity', () => {
  test('should initialize with correct resource values', () => {
    const tank = new Tank('player1', { x: 5, y: 5 });
    
    expect(tank.health.maximum).toBe(5);
    expect(tank.fuel.maximum).toBe(200);
    expect(tank.ammunition.maximum).toBe(20);
  });

  test('should consume fuel when moving', () => {
    const tank = new Tank('player1', { x: 5, y: 5 });
    const initialFuel = tank.fuel.current;
    
    tank.move(Direction.UP, false); // Moving through existing tunnel
    
    expect(tank.fuel.current).toBe(initialFuel - 1);
  });
});
```

## Performance Guidelines

### Meeting Success Criteria

- **60 FPS Target**: Profile with browser DevTools, optimize PixiJS render calls
- **<50ms Input Response**: Test input latency with performance.now() measurements  
- **<100ms Collision Detection**: Benchmark collision algorithms with realistic game loads

### Optimization Checklist

- [ ] Use PixiJS object pooling for projectiles
- [ ] Minimize canvas context switches  
- [ ] Batch terrain updates for tunnel digging
- [ ] Implement spatial partitioning for collision detection
- [ ] Profile frame timing regularly during development

## Troubleshooting

### Common Issues

**PixiJS Not Loading**
```bash
# Check WebGL support
# Open browser console and run:
# console.log(PIXI.utils.isWebGLSupported());
```

**TypeScript Errors**
```bash
# Run type checking
npm run type-check

# Fix common issues
npm install --save-dev @types/pixi.js
```

**Performance Issues**
```bash
# Run performance tests
npm run test -- --testNamePattern="performance"

# Enable browser performance profiling
# Chrome DevTools > Performance > Record during gameplay
```

### Development Tips

1. **Start Simple**: Get basic tank movement working before adding complexity
2. **Test Driven**: Write tests for game logic before implementing features  
3. **Visual Debug**: Add debug overlays for collision boxes and resource levels
4. **Incremental**: Build one feature completely before starting the next
5. **Profile Early**: Monitor FPS from day one to catch performance regressions

## Next Steps

After completing quickstart setup:

1. Review the [Data Model](data-model.md) for entity specifications
2. Check [Game Engine API](contracts/game-engine-api.md) for system interfaces
3. Implement core Tank entity following the defined TypeScript interfaces
4. Set up Jest testing for game mechanics validation
5. Begin PixiJS integration for basic rendering

The game is architected to support iterative development - start with core mechanics and add visual polish incrementally while maintaining 60 FPS performance throughout development.