/**
 * Input Event System Foundation
 * Handles keyboard input for dual-player controls
 */

import type { TankId, PlayerInput } from '../../game/entities/types';
import { PLAYER_CONTROLS } from '../../core/config/constants';

export class InputHandler {
    private keysPressed: Set<string> = new Set();
    private player1Input: PlayerInput;
    private player2Input: PlayerInput;
    private enabled: boolean = false;

    constructor() {
        this.player1Input = this.createEmptyInput();
        this.player2Input = this.createEmptyInput();

        // Bind event handlers
        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.handleKeyUp = this.handleKeyUp.bind(this);
    }

    enable(): void {
        if (this.enabled) return;
        
        window.addEventListener('keydown', this.handleKeyDown);
        window.addEventListener('keyup', this.handleKeyUp);
        this.enabled = true;
        console.log('Input handler enabled');
    }

    disable(): void {
        if (!this.enabled) return;
        
        window.removeEventListener('keydown', this.handleKeyDown);
        window.removeEventListener('keyup', this.handleKeyUp);
        this.keysPressed.clear();
        this.enabled = false;
        console.log('Input handler disabled');
    }

    getPlayerInput(playerId: TankId): PlayerInput {
        return playerId === 'player1' ? this.player1Input : this.player2Input;
    }

    update(): void {
        const timestamp = performance.now();

        // Update Player 1 input state
        this.player1Input = {
            movement: {
                up: this.keysPressed.has(PLAYER_CONTROLS.player1.up),
                down: this.keysPressed.has(PLAYER_CONTROLS.player1.down),
                left: this.keysPressed.has(PLAYER_CONTROLS.player1.left),
                right: this.keysPressed.has(PLAYER_CONTROLS.player1.right),
            },
            actions: {
                fire: this.keysPressed.has(PLAYER_CONTROLS.player1.fire),
            },
            timestamp,
        };

        // Update Player 2 input state
        this.player2Input = {
            movement: {
                up: this.keysPressed.has(PLAYER_CONTROLS.player2.up),
                down: this.keysPressed.has(PLAYER_CONTROLS.player2.down),
                left: this.keysPressed.has(PLAYER_CONTROLS.player2.left),
                right: this.keysPressed.has(PLAYER_CONTROLS.player2.right),
            },
            actions: {
                fire: this.keysPressed.has(PLAYER_CONTROLS.player2.fire),
            },
            timestamp,
        };
    }

    private handleKeyDown(event: KeyboardEvent): void {
        // Prevent default browser behavior for game keys
        if (this.isGameKey(event.code)) {
            event.preventDefault();
            this.keysPressed.add(event.code);
        }
    }

    private handleKeyUp(event: KeyboardEvent): void {
        if (this.isGameKey(event.code)) {
            event.preventDefault();
            this.keysPressed.delete(event.code);
        }
    }

    private isGameKey(code: string): boolean {
        const p1Keys = Object.values(PLAYER_CONTROLS.player1);
        const p2Keys = Object.values(PLAYER_CONTROLS.player2);
        return p1Keys.includes(code) || p2Keys.includes(code);
    }

    private createEmptyInput(): PlayerInput {
        return {
            movement: {
                up: false,
                down: false,
                left: false,
                right: false,
            },
            actions: {
                fire: false,
            },
            timestamp: 0,
        };
    }
}

// Singleton instance
let inputHandler: InputHandler | null = null;

export function getInputHandler(): InputHandler {
    if (!inputHandler) {
        inputHandler = new InputHandler();
    }
    return inputHandler;
}

export function destroyInputHandler(): void {
    if (inputHandler) {
        inputHandler.disable();
        inputHandler = null;
    }
}
