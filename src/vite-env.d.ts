/// <reference types="vite/client" />

/** The studio's build version (package.json), injected at compile time by
 * vite.config.ts's `define` — one source for the footer brand, the engine
 * chip, and the feedback/update surfaces. */
declare const __APP_VERSION__: string;
