/**
 * PixiJS Application Setup
 * Initializes the rendering context for the game
 */

import { Application } from 'pixi.js';
import { RENDERING_CONFIG } from '../../core/config/constants';

let app: Application | null = null;

export async function initializePixiApp(container: HTMLElement): Promise<Application> {
    if (app) {
        return app;
    }

    // Calculate initial dimensions
    const width = Math.max(container.clientWidth, RENDERING_CONFIG.MIN_VIEWPORT_WIDTH);
    const height = Math.max(container.clientHeight, RENDERING_CONFIG.MIN_VIEWPORT_HEIGHT);

    // Create PixiJS application
    app = new Application();
    
    await app.init({
        width,
        height,
        backgroundColor: 0x000000,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
    });

    // Append canvas to container
    container.appendChild(app.canvas as HTMLCanvasElement);

    // Handle window resize
    window.addEventListener('resize', () => {
        if (app) {
            const newWidth = Math.max(container.clientWidth, RENDERING_CONFIG.MIN_VIEWPORT_WIDTH);
            const newHeight = Math.max(container.clientHeight, RENDERING_CONFIG.MIN_VIEWPORT_HEIGHT);
            app.renderer.resize(newWidth, newHeight);
        }
    });

    console.log('PixiJS application initialized:', {
        width,
        height,
        renderer: app.renderer.type,
    });

    return app;
}

export function getPixiApp(): Application | null {
    return app;
}

export function destroyPixiApp(): void {
    if (app) {
        app.destroy(true, { children: true, texture: true });
        app = null;
    }
}
