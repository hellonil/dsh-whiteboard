/** Excalidraw surface for the one whiteboard scene. */
import type { WhiteboardScene, WhiteboardTheme } from './scene.ts';
/** PNG export of the current canvas. */
export interface CanvasExport {
    /** @returns a PNG of the current scene, including its background. */
    exportPng(): Promise<Blob>;
}
/** Props for {@link WhiteboardCanvas}. */
export interface WhiteboardCanvasProps {
    /** Canvas theme. */
    readonly theme: WhiteboardTheme;
    /** Scene read when this instance mounts. */
    readonly scene: WhiteboardScene;
    /** Label shown when Excalidraw fails to render. */
    readonly failedLabel: string;
    /**
     * @param scene - elements and files after a change. The board owns the theme.
     */
    readonly onScene: (scene: Pick<WhiteboardScene, 'elements' | 'files'>) => void;
    /**
     * @param handle - export handle, replaced if Excalidraw publishes a new API.
     */
    readonly onReady: (handle: CanvasExport) => void;
}
/**
 * Mount one Excalidraw canvas.
 * @param props - theme, the scene captured at mount, and change or export callbacks.
 * @returns the canvas, or a failure note when Excalidraw throws.
 */
export declare function WhiteboardCanvas(props: WhiteboardCanvasProps): import("react").JSX.Element;
//# sourceMappingURL=Canvas.d.ts.map