/**
 * Main Game Loop
 * Handles frame updates at target 60 FPS
 */

import { PERFORMANCE_TARGETS } from '../config/constants';

export type UpdateCallback = (deltaTime: number) => void;
export type RenderCallback = () => void;

export class MainLoop {
    private running: boolean = false;
    private lastFrameTime: number = 0;
    private frameCount: number = 0;
    private fpsUpdateTime: number = 0;
    private currentFPS: number = 0;
    private animationFrameId: number | null = null;

    private updateCallbacks: UpdateCallback[] = [];
    private renderCallbacks: RenderCallback[] = [];

    constructor() {
        this.loop = this.loop.bind(this);
    }

    start(): void {
        if (this.running) {
            console.warn('Game loop already running');
            return;
        }

        this.running = true;
        this.lastFrameTime = performance.now();
        this.fpsUpdateTime = this.lastFrameTime;
        this.frameCount = 0;
        this.animationFrameId = requestAnimationFrame(this.loop);
        
        console.log('Game loop started');
    }

    stop(): void {
        this.running = false;
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        console.log('Game loop stopped');
    }

    pause(): void {
        this.running = false;
        console.log('Game loop paused');
    }

    resume(): void {
        if (!this.running) {
            this.running = true;
            this.lastFrameTime = performance.now();
            this.animationFrameId = requestAnimationFrame(this.loop);
            console.log('Game loop resumed');
        }
    }

    registerUpdateCallback(callback: UpdateCallback): void {
        this.updateCallbacks.push(callback);
    }

    registerRenderCallback(callback: RenderCallback): void {
        this.renderCallbacks.push(callback);
    }

    clearCallbacks(): void {
        this.updateCallbacks = [];
        this.renderCallbacks = [];
    }

    getFrameRate(): number {
        return this.currentFPS;
    }

    isRunning(): boolean {
        return this.running;
    }

    private loop(currentTime: number): void {
        if (!this.running) return;

        // Calculate delta time in seconds
        const deltaTime = (currentTime - this.lastFrameTime) / 1000;
        this.lastFrameTime = currentTime;

        // Update FPS counter
        this.frameCount++;
        if (currentTime - this.fpsUpdateTime >= 1000) {
            this.currentFPS = this.frameCount;
            this.frameCount = 0;
            this.fpsUpdateTime = currentTime;
        }

        // Execute update callbacks
        for (const callback of this.updateCallbacks) {
            callback(deltaTime);
        }

        // Execute render callbacks
        for (const callback of this.renderCallbacks) {
            callback();
        }

        // Schedule next frame
        this.animationFrameId = requestAnimationFrame(this.loop);
    }
}

// Singleton instance
let mainLoop: MainLoop | null = null;

export function getMainLoop(): MainLoop {
    if (!mainLoop) {
        mainLoop = new MainLoop();
    }
    return mainLoop;
}

export function destroyMainLoop(): void {
    if (mainLoop) {
        mainLoop.stop();
        mainLoop.clearCallbacks();
        mainLoop = null;
    }
}
