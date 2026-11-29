/** Queue one whiteboard PNG and prompt on a chosen session. */
import type { ISessions } from '@deepseek-ai/dsh-api-session-controller/client';
import type { SessionId } from '@deepseek-ai/dsh-session/types';
declare module '@deepseek-ai/dsh-api-session-controller/client' {
    interface SessionReferenceSourceMap {
        /** One drawing sent from the whiteboard into a session. */
        whiteboardExport: unknown;
    }
}
/** Whether the session accepted the drawing. */
export type QueueDrawingResult = {
    readonly ok: true;
} | {
    readonly ok: false;
};
/**
 * Encode `blob` as canonical base64, without a data-URL prefix.
 * @param blob - PNG bytes.
 * @returns canonical base64 of the bytes.
 */
export declare function canonicalBase64(blob: Blob): Promise<string>;
/**
 * Queue a user message containing the drawing and `prompt`.
 * An empty prompt is refused before the session is retained.
 * @param sessions - client session service.
 * @param sessionId - session that should continue from the drawing.
 * @param prompt - text sent with the image. Blank text is refused.
 * @param png - exported canvas image.
 * @returns whether the session accepted the message.
 */
export declare function queueDrawing(sessions: Pick<ISessions, 'using'>, sessionId: SessionId, prompt: string, png: Blob): Promise<QueueDrawingResult>;
//# sourceMappingURL=queue.d.ts.map