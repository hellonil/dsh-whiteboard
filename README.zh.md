# dsh-whiteboard

[English](https://github.com/hellonil/dsh-whiteboard#readme) · 简体中文

在 DeepSeek Harness 侧栏用 Excalidraw 画图。可以保存可编辑的图稿，也可以将 PNG 和提示词一起发给会话。

![从画稿导出 PNG，再交给会话的白板流程图](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/hero.png)

## 使用示例

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/example.png)

1. 在右侧栏的工具里打开「画板」，绘制示意图。
2. 点击「保存」下载 `whiteboard.excalidraw`，或点击「打开」载入已保存的图稿。
3. 点击「发送到会话」，选择目标会话并填写提示词。图像和提示词会一起进入会话队列。

例如，可以画出两个布局方案，请会话比较它们。

## 安装

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/install.png)

通过 npm 安装到 DSH 的 `web` 配置。

```sh
dsh plugin --profile web add @hellonil/dsh-whiteboard
```

也可以安装 GitHub Release 安装包。

```sh
dsh plugin --profile web add https://github.com/hellonil/dsh-whiteboard/releases/download/v0.1.0/dsh-whiteboard-0.1.0.tgz
```

适用 DeepSeek Harness `0.2.3-alpha.2`。在 DSH Web 的「插件」中按需启用组合包，然后刷新页面。若旧组合包已提供同一功能，请先停用旧组合包。

<details>
<summary>从本地检出安装</summary>

```sh
npm pack
dsh plugin --profile web add ./hellonil-dsh-whiteboard-0.1.0.tgz
```

</details>

## 数据与兼容性

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/behavior.png)

同一个浏览器只保存一份画稿，各会话共用。重新加载会恢复画稿，同时清除画布的撤销历史。两个白板标签页会编辑同一份画稿。

会话会收到 PNG 附件和你的提示词。需要继续编辑时，保留 `.excalidraw` 文件。图片受宿主的附件大小限制。插件无需 YAML 配置。

## 开发与许可

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/develop.png)

安装开发依赖，使用 `DSH_SOURCE_ROOT=/absolute/path/to/deepseek-harness pnpm run bundle` 构建。`DSH_SOURCE_ROOT` 指向同版本且已构建的 DSH 源码检出目录。

[MIT](https://github.com/hellonil/dsh-whiteboard/blob/main/LICENSE).
