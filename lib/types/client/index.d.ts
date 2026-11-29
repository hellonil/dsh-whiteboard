/** Browser plugin: one Excalidraw canvas in the right sidebar. */
import type { Context } from '@deepseek-ai/cordis';
/** Sidebar implementation identity. The tab body registers under this key. */
export declare const WHITEBOARD_ID = "@hellonil/dsh-whiteboard";
/** Tab kind opened from the guide and the new-tab menu. */
export declare const WHITEBOARD_KIND = "whiteboard";
/** Services required to register the canvas and to queue a prompt. */
export declare const inject: string[];
/**
 * Register the whiteboard for this plugin's lifetime.
 * @param ctx - client plugin context.
 * @returns nothing. Disposing the plugin removes the tab, dictionaries, and stylesheet.
 */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map