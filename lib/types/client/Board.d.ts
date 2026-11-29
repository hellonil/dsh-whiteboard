/** Sidebar body: one Excalidraw canvas, local save, and send-to-session. */
import type { SessionId } from '@deepseek-ai/dsh-session/types';
import type { ISessions } from '@deepseek-ai/dsh-api-session-controller/client';
import type { InjectFace, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots';
import type { NS } from './locales.ts';
import type { QueueDrawingResult } from './queue.ts';
import { type WhiteboardStorage } from './scene.ts';
/** Data and actions the registration passes into {@link WhiteboardView}. */
export interface WhiteboardInjected {
    /** Session whose sidebar is showing the board. Used as the default send target. */
    readonly sessionId: SessionId;
    /** Browser store for the one shared scene. */
    readonly storage: WhiteboardStorage;
    /** @returns whether a missing document should start dark. */
    readonly prefersDark: () => boolean;
    /**
     * Queue the PNG and prompt on a session.
     * @param sessionId - target session.
     * @param prompt - text sent with the image.
     * @param png - exported canvas.
     * @returns whether the session accepted the message.
     */
    readonly queueDrawing: (sessionId: SessionId, prompt: string, png: Blob) => Promise<QueueDrawingResult>;
    /** Session catalog. The renderer binds it as `useCatalog`. */
    readonly hooks: {
        readonly catalog: ISessions['list'];
    };
}
/** Sidebar props for the whiteboard body. */
export type WhiteboardProps = InjectFace<WhiteboardInjected> & PropsLocale<typeof NS>;
/**
 * Render the whiteboard for one sidebar tab.
 * @param props - catalog, storage, and the send action.
 * @returns the toolbar, status, canvas, and send dialog.
 */
export declare function WhiteboardView(props: WhiteboardProps): import("react").JSX.Element;
//# sourceMappingURL=Board.d.ts.map