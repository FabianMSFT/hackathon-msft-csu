/**
 * Tunneler Web Game - Main Entry Point
 * A two-player tank battle game featuring underground combat
 */

import { initializePixiApp } from './graphics/renderer/pixiApp';
import { getMainLoop } from './core/gameloop/mainLoop';
import { getInputHandler } from './ui/controls/inputHandler';

console.log('Tunneler Web Game initializing...');

async function initializeGame(): Promise<void> {
    try {
        const loading = document.getElementById('loading');
        const container = document.getElementById('game-container');
        
        if (!container) {
            throw new Error('Game container not found');
        }

        if (loading) {
            loading.textContent = 'Initializing rendering system...';
        }

        // Initialize PixiJS
        const app = await initializePixiApp(container);
        console.log('PixiJS initialized');

        if (loading) {
            loading.textContent = 'Setting up game systems...';
        }

        // Initialize game loop
        const gameLoop = getMainLoop();
        
        // Initialize input handler
        const inputHandler = getInputHandler();
        inputHandler.enable();

        // Register input update in game loop
        gameLoop.registerUpdateCallback(() => {
            inputHandler.update();
        });

        // Add FPS display callback
        gameLoop.registerRenderCallback(() => {
            const fps = gameLoop.getFrameRate();
            if (fps > 0 && loading) {
                loading.textContent = `Game Running - FPS: ${fps}`;
                loading.style.fontSize = '14px';
                loading.style.top = '10px';
                loading.style.left = '10px';
                loading.style.transform = 'none';
            }
        });

        // Start the game loop
        gameLoop.start();

        if (loading) {
            loading.textContent = 'Systems initialized! Game entities loading...';
        }

        console.log('Game systems ready - Phase 2 complete');
        console.log('Press WASD+Q (Player 1) or IJKL+U (Player 2) to test inputs');
        
    } catch (error) {
        console.error('Failed to initialize game:', error);
        const loading = document.getElementById('loading');
        if (loading) {
            loading.textContent = 'Error loading game. Check console for details.';
        }
    }
}

// Start the game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeGame);
} else {
    initializeGame();
}

export {};
