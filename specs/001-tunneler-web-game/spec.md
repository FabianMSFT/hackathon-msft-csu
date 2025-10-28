# Feature Specification: Tunneler Web Game

**Feature Branch**: `001-tunneler-web-game`  
**Created**: October 28, 2025  
**Status**: Draft  

## Overview

A web-based recreation of the classic DOS PC game Tunneler, featuring two-player head-to-head tank battles in underground environments. Players control tanks that dig tunnels through solid earth to seek and destroy their opponent in real-time combat with strategic resource management.

## Clarifications

### Session 2025-10-28

- Q: Resource Initial Values → A: Medium resources (Fuel: 200, Ammo: 20, Health: 5 hits) - Balanced strategic play
- Q: Input Control Scheme → A: Player 1: WASD + Q (shoot), Player 2: IJKL + U (shoot)
- Q: Map Size and Scale → A: Medium map (40x30 cells) default with configurable sizing options
- Q: Radar Functionality → A: Radar is a minimap for player navigation, showing own position and tunnel network, not enemy detection
- Q: Simultaneous Action Resolution → A: Simultaneous destruction results in draw/tie round

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Core Underground Combat (Priority: P0)

Two players engage in the fundamental Tunneler experience: starting in separate underground bases, digging tunnels through solid earth, and hunting each other with limited visibility and resources.

**Why this priority**: This is the defining gameplay mechanic of Tunneler. Without underground tunneling combat, the game has no identity.

**Independent Test**: Load game, start match, verify both players can dig tunnels from their bases and engage in combat using projectiles that travel through tunnel networks.

**Acceptance Scenarios**:
1. **Given** a new match starts, **When** each player spawns, **Then** they begin in separate underground bases at opposite map sides with solid earth filling the battlefield
2. **Given** a tank moves into solid earth, **When** the movement occurs, **Then** a tunnel is automatically dug and fuel is consumed
3. **Given** a tank moves through existing tunnels, **When** the movement occurs, **Then** movement is faster and consumes less fuel than digging
4. **Given** a player fires their cannon, **When** the shot travels, **Then** it continues straight down tunnels until hitting a wall, enemy tank, or leaving the battlefield

---

### User Story 2 - Limited Visibility and Radar System (Priority: P0)

Players experience strategic tension through restricted vision limited to their tunnel network, with radar providing crucial but limited information about enemy position and movement.

**Why this priority**: The fog of war and radar mechanics create the core suspense and strategic depth of Tunneler.

**Independent Test**: Verify players can only see within their own tunnels, and radar shows enemy position only when enemy is moving, firing, or within radar range.

**Acceptance Scenarios**:
1. **Given** a player is in their tunnels, **When** viewing the battlefield, **Then** they can only see areas within their own tunnel system and immediate surroundings
2. **Given** a player checks the radar minimap, **When** viewing it, **Then** they see their own position, base location, and tunnel network layout
3. **Given** players want to locate enemies, **When** searching, **Then** they must rely on visual contact within tunnel networks since radar shows no enemy information
4. **Given** tunnels connect different areas, **When** a player moves through them, **Then** their vision extends through the connected tunnel network

---

### User Story 3 - Resource Management and Base Operations (Priority: P1)

Players must strategically manage fuel, ammunition, and health while using their base as a critical lifeline for resupply and strategic positioning.

**Why this priority**: Resource management adds strategic depth and prevents mindless tunneling, creating meaningful tactical decisions.

**Independent Test**: Verify fuel consumption during digging, ammo depletion during firing, health reduction when hit, and automatic resupply when returning to base.

**Acceptance Scenarios**:
1. **Given** a tank is digging tunnels, **When** fuel depletes to zero, **Then** the tank becomes immobilized until refueled
2. **Given** a tank fires repeatedly, **When** ammunition runs out, **Then** the tank cannot fire until resupplied
3. **Given** a tank returns to its base, **When** it enters the base area, **Then** fuel, ammunition, and health are automatically replenished
4. **Given** an enemy discovers a player's base, **When** the enemy enters it, **Then** they can potentially camp or ambush the base owner

---

### User Story 4 - Victory and Match Resolution (Priority: P1)

Clear victory conditions with immediate match resolution when achieved, supporting both single matches and multi-round tournaments.

**Why this priority**: Clear win/loss conditions are essential for competitive gameplay and player satisfaction.

**Independent Test**: Verify immediate victory when enemy health reaches zero, and proper match state management for single games and tournament modes.

**Acceptance Scenarios**:
1. **Given** a tank's health reaches zero, **When** this occurs, **Then** the tank is destroyed and the match ends immediately with victory for the surviving player
2. **Given** multiple rounds are configured, **When** a match ends, **Then** scores are recorded and a new round begins with fresh tank states
3. **Given** tournament mode is active, **When** the final round ends, **Then** an overall winner is declared based on accumulated scores

---

### Edge Cases

- **Simultaneous tank destruction**: Results in draw/tie round with no winner declared
- **Tunnel intersection conflicts**: Both players can dig through the same area, creating shared tunnel space
- **Firing without ammunition**: Action is prevented, no shot fired, player must resupply
- **Radar at close proximity**: Minimap continues showing only own position and tunnels regardless of enemy proximity
- **Fuel depletion away from base**: Tank becomes immobilized until fuel is somehow replenished (game design choice: allow rescue mechanics or force restart)

## Requirements *(mandatory)*

### Functional Requirements

**Core Gameplay**
- **FR-001**: System MUST spawn two tanks in separate underground bases at opposite sides of the battlefield
- **FR-002**: System MUST fill the battlefield with solid earth except for base areas and immediate surroundings
- **FR-002a**: System MUST provide configurable map sizes with default 40x30 cell battlefield and options for smaller/larger dimensions
- **FR-003**: System MUST enable four-directional tank movement (up, down, left, right) with automatic tunnel digging through solid earth
- **FR-003a**: System MUST support Player 1 controls (WASD movement + Q firing) and Player 2 controls (IJKL movement + U firing) without input conflicts
- **FR-004**: System MUST consume fuel when digging new tunnels and less fuel when moving through existing tunnels
- **FR-005**: System MUST provide straight-line projectile firing that travels through tunnels until collision

**Visibility and Detection**
- **FR-006**: System MUST restrict player vision to their current tunnel system and immediate surroundings only
- **FR-007**: System MUST provide radar minimap showing player's own position, base location, and tunnel network for navigation
- **FR-008**: System MUST NOT display enemy position or activity on radar minimap, maintaining fog of war

**Resource Management**
- **FR-009**: System MUST track fuel levels and immobilize tanks when fuel reaches zero
- **FR-010**: System MUST track ammunition count and prevent firing when depleted
- **FR-011**: System MUST track health points and reduce them when hit by enemy fire
- **FR-012**: System MUST automatically replenish fuel, ammunition, and health when tanks return to their base

**Combat and Victory**
- **FR-013**: System MUST register damage when projectiles hit enemy tanks
- **FR-014**: System MUST destroy tanks when health reaches zero and immediately end the match
- **FR-015**: System MUST declare victory for the surviving player when opponent is destroyed
- **FR-015a**: System MUST declare a draw/tie when both tanks are destroyed simultaneously

**Base Operations**
- **FR-016**: System MUST allow enemy tanks to enter opponent bases for camping or ambush tactics
- **FR-017**: System MUST maintain base functionality (resupply) even when enemy presence is detected

### Key Entities

**Tank**
- Position coordinates (x, y)
- Health points (current/maximum: 5 hits)
- Fuel level (current/maximum: 200 units)  
- Ammunition count (current/maximum: 20 rounds)
- Facing direction
- Movement state (stationary/moving)
- Base location reference

**Battlefield Map**
- Two-dimensional grid of terrain cells (default 40x30, configurable)
- Cell types: solid earth, empty space (tunnel), base area
- Player base locations (opposite corners/sides)
- Tunnel network connectivity data

**Projectile**
- Current position and trajectory
- Travel direction
- Damage value
- Active/inactive state

**Radar System**
- Player position tracking
- Own tunnel network mapping
- Base location display
- Mini-map data representation

**Game Session**
- Current match state
- Round counter (for multi-round games)
- Score tracking
- Victory conditions configuration

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Players can complete matches in 2-5 minutes, encouraging replay and experimentation
- **SC-002**: Tank controls respond within 50ms of input for fluid underground navigation
- **SC-003**: Fuel consumption creates meaningful strategic decisions requiring base returns every 2-3 minutes of active digging
- **SC-004**: Radar minimap accurately displays player's position and tunnel network for effective navigation
- **SC-005**: Combat resolution (projectile hit registration) occurs within 100ms for immediate tactical feedback
- **SC-006**: Players experience suspense and tension through successful fog of war implementation measurable by engagement duration

## Assumptions

- Players will use a single device capable of supporting two-player local input (keyboard or dual gamepads)
- Match duration expectations align with original Tunneler (2-5 minutes per round)
- Modern web browsers support real-time graphics rendering sufficient for smooth tunnel digging animations
- Players understand the strategic value of fuel conservation vs. aggressive exploration
- Base camping is considered a valid tactical strategy, not a design flaw
- Visual representation will be top-down 2D perspective similar to original Tunneler
- Audio feedback enhances experience but is not required for core gameplay functionality
