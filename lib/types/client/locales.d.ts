/** Whiteboard labels. Product copy lives in these dictionaries. */
/** Namespace owned by the whiteboard plugin. */
export declare const NS = "whiteboard";
/** Simplified Chinese labels and the key set. */
export declare const zh: {
    readonly 'tab.title': "画板";
    readonly 'tab.description': "在一张 Excalidraw 画布上绘图，保存到这台电脑，或连同提示发送到某个会话。";
    readonly save: "保存";
    readonly open: "打开";
    readonly send: "发送到会话";
    readonly theme: "主题";
    readonly 'theme.light': "浅色";
    readonly 'theme.dark': "深色";
    readonly 'dialog.title': "发送画板";
    readonly 'dialog.description': "该会话会收到这张图和你的提示，并从这条消息继续。";
    readonly 'dialog.session': "会话";
    readonly 'dialog.choose': "选择会话";
    readonly 'dialog.prompt': "提示";
    readonly 'dialog.placeholder': "希望代理根据这张图做什么？";
    readonly 'dialog.cancel': "取消";
    readonly 'dialog.submit': "发送";
    readonly 'dialog.sending': "正在发送";
    readonly 'status.saved': "已开始下载。";
    readonly 'status.sent': "已发送。该会话会按你的提示继续。";
    readonly 'status.sendFailed': "画板没能发送。请再试一次。";
    readonly 'status.openFailed': "这个文件不是 Excalidraw 画板。";
    readonly 'status.empty': "没有可选的会话。";
    readonly 'canvas.failed': "画布无法加载。";
};
/** Dictionary keys accepted by this plugin's translator. */
export type WhiteboardKey = keyof typeof zh;
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** Whiteboard canvas, theme, and send dialog. */
        whiteboard: WhiteboardKey;
    }
}
/** English labels, checked against the Chinese key set. */
export declare const en: Record<WhiteboardKey, string>;
/** Japanese labels. */
export declare const ja: Record<WhiteboardKey, string>;
/** Spanish labels. */
export declare const es: Record<WhiteboardKey, string>;
/** French labels. */
export declare const fr: Record<WhiteboardKey, string>;
/** German labels. */
export declare const de: Record<WhiteboardKey, string>;
/** Russian labels. */
export declare const ru: Record<WhiteboardKey, string>;
/** Portuguese labels. */
export declare const pt: Record<WhiteboardKey, string>;
//# sourceMappingURL=locales.d.ts.map