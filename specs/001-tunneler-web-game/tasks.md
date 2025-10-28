# Implementation Tasks: Tunneler Web Game

**Branch**: `001-tunneler-web-game` | **Date**: October 28, 2025 | **Spec**: [spec.md](spec.md)

## Task Overview

**Total Tasks**: 42 tasks across 6 phases  
**Parallelizable Tasks**: 28 tasks marked with [P]  
**User Stories**: 4 user stories (2 x P0, 2 x P1)  
**Technology Stack**: TypeScript + PixiJS + Vite + Jest

## Implementation Strategy

### MVP Scope (Recommended First Iteration)
Focus on **User Story 1 (Core Underground Combat)** only for initial MVP:
- Basic tank movement and tunnel digging
- Simple projectile combat
- Splitscreen rendering
- Two-player input handling

### Incremental Delivery Plan
1. **MVP**: User Story 1 (Core Combat) - Week 1-2
2. **Alpha**: + User Story 2 (Visibility/Radar) - Week 3  
3. **Beta**: + User Story 3 (Resource Management) - Week 4
4. **Release**: + User Story 4 (Victory Conditions) + Polish - Week 5

## Phase 1: Project Setup

**Goal**: Initialize development environment and basic project structure

### Setup Tasks
- [x] T001 Initialize npm project with package.json in project root
- [x] T002 Install core dependencies (pixi.js@^8.0.0, typescript, vite) in project root
- [x] T003 [P] Configure TypeScript with tsconfig.json in project root
- [x] T004 [P] Configure Vite build system with vite.config.ts in project root  
- [x] T005 [P] Setup Jest testing framework with jest.config.js in project root
- [x] T006 Create project directory structure per implementation plan in src/
- [x] T007 [P] Create main HTML entry point in public/index.html
- [x] T008 [P] Create main TypeScript entry point in src/main.ts
- [x] T009 [P] Setup development scripts in package.json (dev, build, test)

## Phase 2: Foundational Systems

**Goal**: Core infrastructure required by all user stories

### Core Infrastructure 
- [x] T010 [P] Define base TypeScript interfaces in src/game/entities/types.ts
- [x] T011 [P] Create Vector2D and utility types in src/game/utils/math.ts
- [x] T012 [P] Implement game constants and configuration in src/core/config/constants.ts
- [x] T013 Initialize PixiJS application in src/graphics/renderer/pixiApp.ts
- [x] T014 [P] Create base game loop structure in src/core/gameloop/mainLoop.ts
- [x] T015 [P] Setup input event system foundation in src/ui/controls/inputHandler.ts

## Phase 3: User Story 1 - Core Underground Combat (P0)

**Story Goal**: Two players can engage in basic tank combat with tunnel digging mechanics

**Independent Test Criteria**: 
- Load game → start match → both players spawn in separate bases
- Players can move tanks and automatically dig tunnels through solid earth
- Players can fire projectiles that travel through tunnel networks
- Projectiles can hit and destroy enemy tanks

### US1 Core Entities
- [x] T016 [P] [US1] Implement Tank entity class in src/game/entities/tank.ts
- [x] T017 [P] [US1] Implement BattlefieldMap entity in src/game/entities/battlefieldMap.ts
- [x] T018 [P] [US1] Implement Projectile entity in src/game/entities/projectile.ts
- [x] T019 [P] [US1] Create terrain cell management in src/game/components/terrainManager.ts

### US1 Core Systems
- [ ] T020 [US1] Implement movement system with tunnel digging in src/game/systems/movementSystem.ts
- [ ] T021 [P] [US1] Implement collision detection system in src/game/systems/collisionSystem.ts
- [ ] T022 [P] [US1] Implement projectile physics system in src/game/systems/projectileSystem.ts
- [ ] T023 [US1] Create game engine coordinator in src/game/systems/gameEngine.ts

### US1 Input & Rendering
- [ ] T024 [P] [US1] Implement dual-player input handling (WASD+Q, IJKL+U) in src/ui/controls/playerInputs.ts
- [ ] T025 [US1] Create PixiJS splitscreen renderer in src/graphics/renderer/splitscreenRenderer.ts
- [ ] T026 [P] [US1] Implement tank sprite rendering in src/graphics/renderer/tankRenderer.ts
- [ ] T027 [P] [US1] Implement terrain/tunnel rendering in src/graphics/renderer/terrainRenderer.ts
- [ ] T028 [P] [US1] Implement projectile animation in src/graphics/animations/projectileAnimation.ts

### US1 Integration
- [ ] T029 [US1] Integrate all US1 systems in main game loop in src/core/gameloop/mainLoop.ts
- [ ] T030 [US1] Create game session management for US1 in src/core/state/gameSession.ts

## Phase 4: User Story 2 - Limited Visibility and Radar System (P0)

**Story Goal**: Players experience fog of war with radar minimap for navigation

**Independent Test Criteria**:
- Players can only see within their own tunnel networks  
- Radar minimap shows player position, base, and own tunnels
- Radar does NOT show enemy position or activities
- Vision extends through connected tunnel networks

### US2 Visibility System
- [ ] T031 [P] [US2] Implement fog of war vision system in src/game/systems/visionSystem.ts
- [ ] T032 [P] [US2] Create radar minimap component in src/ui/hud/radarMinimap.ts
- [ ] T033 [P] [US2] Implement tunnel network tracking in src/game/components/tunnelTracker.ts

### US2 Rendering Updates  
- [ ] T034 [US2] Update splitscreen renderer with fog of war in src/graphics/renderer/splitscreenRenderer.ts
- [ ] T035 [P] [US2] Create radar minimap renderer in src/graphics/renderer/radarRenderer.ts
- [ ] T036 [US2] Integrate vision system with terrain renderer in src/graphics/renderer/terrainRenderer.ts

## Phase 5: User Story 3 - Resource Management and Base Operations (P1)

**Story Goal**: Strategic fuel, ammunition, and health management with base resupply

**Independent Test Criteria**:
- Fuel consumption varies between digging vs moving through tunnels
- Ammunition depletes with each shot, prevents firing when empty  
- Health reduces when hit, tank destroyed at zero health
- Base entry automatically replenishes all resources

### US3 Resource Systems
- [ ] T037 [P] [US3] Implement resource manager in src/game/components/resourceManager.ts
- [ ] T038 [P] [US3] Create base operations system in src/game/systems/baseSystem.ts
- [ ] T039 [P] [US3] Add resource validation to movement/combat systems in src/game/systems/movementSystem.ts

### US3 UI Components
- [ ] T040 [P] [US3] Create resource display HUD in src/ui/hud/resourceHUD.ts
- [ ] T041 [US3] Integrate resource HUD with splitscreen renderer in src/graphics/renderer/splitscreenRenderer.ts

## Phase 6: User Story 4 - Victory Conditions & Polish

**Story Goal**: Complete match resolution with single games and multi-round tournaments

**Independent Test Criteria**:
- Immediate victory when enemy health reaches zero
- Draw/tie declaration for simultaneous destruction  
- Score tracking across multiple rounds
- Tournament mode with overall winner

### US4 Match Resolution
- [ ] T042 [P] [US4] Implement victory condition system in src/game/systems/victorySystem.ts
- [ ] T043 [P] [US4] Create match state manager with scoring in src/core/state/matchManager.ts
- [ ] T044 [P] [US4] Add simultaneous action resolution in src/game/systems/combatSystem.ts

### US4 Game Modes & UI
- [ ] T045 [P] [US4] Create game mode selection screen in src/ui/screens/modeSelectScreen.ts
- [ ] T046 [P] [US4] Implement results display screen in src/ui/screens/resultsScreen.ts
- [ ] T047 [US4] Add tournament mode management in src/core/state/tournamentManager.ts

### Final Polish
- [ ] T048 [P] Add audio system integration in src/graphics/audio/audioManager.ts
- [ ] T049 [P] Implement particle effects for explosions in src/graphics/animations/particleEffects.ts
- [ ] T050 [P] Create main menu screen in src/ui/screens/menuScreen.ts
- [ ] T051 Performance optimization pass across all systems
- [ ] T052 Cross-browser compatibility testing and fixes

## Dependencies & Execution Order

### Story Dependencies
```
Setup (Phase 1) → Foundational (Phase 2) → US1 (Phase 3)
                                              ↓
                                            US2 (Phase 4)
                                              ↓  
                                            US3 (Phase 5)
                                              ↓
                                            US4 (Phase 6) + Polish
```

### Within-Story Dependencies
- **US1**: Entities → Systems → Rendering → Integration
- **US2**: US1 Complete → Vision Systems → Radar → Rendering Integration  
- **US3**: US1-2 Complete → Resource Systems → UI Components → Integration
- **US4**: US1-3 Complete → Victory Systems → UI → Polish

### Parallel Execution Opportunities

**Phase 1 (Setup)**: T003, T004, T005, T007, T008, T009 can run in parallel after T001-T002

**Phase 2 (Foundational)**: T010, T011, T012, T014, T015 can run in parallel after T013

**Phase 3 (US1)**: 
- Parallel Group A: T016, T017, T018, T019 (Entity classes)
- Parallel Group B: T021, T022 (Independent systems) 
- Parallel Group C: T024, T026, T027, T028 (Rendering components)
- Sequential: T020 → T023 → T025 → T029 → T030

**Phase 4-6**: Similar parallel grouping for independent components within each story

## Testing Strategy

### Unit Testing (Optional - not specified in requirements)
If TDD approach is desired, add test tasks before each implementation task:
- Entity tests before entity implementation
- System tests before system implementation  
- Integration tests before system integration

### Performance Testing
- Monitor 60 FPS target during T025, T029, T034, T036, T041, T051
- Measure <50ms input response during T024, T039
- Validate <100ms collision detection during T021, T044

### Independent Story Testing
Each phase includes complete testing criteria to validate story completion before proceeding to next user story.

## File Path Reference

All task file paths are absolute within the project structure defined in the implementation plan. Key directories:
- **Entities**: `src/game/entities/`
- **Systems**: `src/game/systems/`  
- **Components**: `src/game/components/`
- **Rendering**: `src/graphics/renderer/`
- **UI**: `src/ui/{screens,hud,controls}/`
- **Core**: `src/core/{gameloop,state,config}/`
- **Tests**: `tests/{unit,integration,performance}/`

This task breakdown enables independent implementation of user stories with clear testing criteria and optimal parallel execution opportunities.