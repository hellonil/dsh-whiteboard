/** Browser-local Excalidraw document for the one whiteboard scene. */
/** Light or dark canvas theme chosen on the board. */
export type WhiteboardTheme = 'light' | 'dark';
/** Elements, embedded files, and theme restored into Excalidraw. */
export interface WhiteboardScene {
    /** Excalidraw elements, without deleted ones. */
    readonly elements: readonly unknown[];
    /** Excalidraw file payloads keyed by element id. */
    readonly files: Readonly<Record<string, unknown>>;
    /** Canvas theme stored with the document. */
    readonly theme: WhiteboardTheme;
}
/** `localStorage` key for the one shared scene. */
export declare const SCENE_KEY = "dsh.whiteboard.scene";
/** File name used for the downloaded Excalidraw document. */
export declare const SCENE_FILE = "whiteboard.excalidraw";
/** How long a stroke waits before the browser store is rewritten. */
export declare const SAVE_DELAY_MS = 300;
/** A string store. `localStorage` satisfies it; tests pass a memory store. */
export interface KeyValueStorage {
    /**
     * @param key - stored document key.
     * @returns the stored text, or null when the key is absent.
     */
    getItem(key: string): string | null;
    /**
     * @param key - stored document key.
     * @param value - document text.
     */
    setItem(key: string, value: string): void;
}
/** Read and write the one scene document. */
export interface WhiteboardStorage {
    /**
     * @param prefersDark - theme used when no document is stored.
     * @returns the stored scene, or an empty scene when the document is missing or unreadable.
     */
    read(prefersDark: boolean): WhiteboardScene;
    /**
     * @param scene - scene to persist.
     * @returns whether the store accepted the document.
     */
    write(scene: WhiteboardScene): boolean;
}
/**
 * @param theme - theme of the empty canvas.
 * @returns a scene with no elements.
 */
export declare function emptyScene(theme: WhiteboardTheme): WhiteboardScene;
/**
 * Whether the OS preference asks for a dark canvas when the board has no saved theme.
 * @param match - lookup for one media query; absence means light.
 * @returns whether the dark-scheme query matches.
 */
export declare function prefersDarkTheme(match: (query: string) => {
    matches: boolean;
} | undefined): boolean;
/**
 * @param value - parsed JSON from an Excalidraw file or this board's document.
 * @param fallback - theme used when the document names none.
 * @returns the scene, or undefined when `value` is not an Excalidraw document.
 */
export declare function parseScene(value: unknown, fallback: WhiteboardTheme): WhiteboardScene | undefined;
/**
 * @param scene - scene to download or store.
 * @returns an Excalidraw JSON document.
 */
export declare function sceneDocument(scene: WhiteboardScene): string;
/**
 * @param storage - browser or test store.
 * @param key - document key. Defaults to {@link SCENE_KEY}.
 * @returns a storage bound to that key.
 */
export declare function createWhiteboardStorage(storage: KeyValueStorage, key?: string): WhiteboardStorage;
/**
 * Schedule `action` until calls pause for `delayMs`.
 * @param action - work to run after the pause.
 * @param delayMs - quiet period before `action` runs.
 * @returns call and cancel handles. `cancel` drops a pending run.
 */
export declare function debounce(action: () => void, delayMs: number): {
    call(): void;
    cancel(): void;
};
/**
 * Start a download of `blob`.
 * @param name - suggested file name.
 * @param blob - file bytes.
 */
export declare function downloadBlob(name: string, blob: Blob): void;
//# sourceMappingURL=scene.d.ts.map