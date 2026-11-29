# dsh-whiteboard

English · [简体中文](https://github.com/hellonil/dsh-whiteboard/blob/main/README.zh.md)

Sketch in Excalidraw from the DeepSeek Harness sidebar. Save an editable scene or send a PNG with a prompt to a session.

![Whiteboard workflow diagram from sketch to PNG to session](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/hero.png)

## Quick example

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/example.png)

1. Open **Whiteboard** from the tools in the right sidebar and draw your diagram.
2. Select **Save** to download `whiteboard.excalidraw`, or **Open** to restore a saved scene.
3. Select **Send to session**, choose a session, and write a prompt. The plugin queues the image and prompt together.

For example, sketch two alternative layouts and ask the session to compare them.

## Installation

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/install.png)

Install from npm with DSH’s `web` profile.

```sh
dsh plugin --profile web add @hellonil/dsh-whiteboard
```

Alternatively, install the GitHub Release package.

```sh
dsh plugin --profile web add https://github.com/hellonil/dsh-whiteboard/releases/download/v0.1.0/dsh-whiteboard-0.1.0.tgz
```

Requires DeepSeek Harness `0.2.3-alpha.2`. Open **Plugins** in DSH Web, enable the bundle if needed, and refresh. Disable an older bundle that already provides this feature before enabling this one.

<details>
<summary>Install from a local checkout</summary>

```sh
npm pack
dsh plugin --profile web add ./hellonil-dsh-whiteboard-0.1.0.tgz
```

</details>

## Data and compatibility

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/behavior.png)

Each browser keeps one scene shared across sessions. Reloading restores the scene and clears the canvas undo history. Two open Whiteboard tabs edit the same scene.

The session receives a PNG attachment and your prompt. Keep the `.excalidraw` file if you want to edit the source later. The host's attachment size limits apply. The plugin has no YAML settings.

## Development and license

![](https://raw.githubusercontent.com/hellonil/dsh-whiteboard/main/docs/assets/develop.png)

Install the development dependencies. Run `DSH_SOURCE_ROOT=/absolute/path/to/deepseek-harness pnpm run bundle` with a built checkout of the matching DSH version.

[MIT](https://github.com/hellonil/dsh-whiteboard/blob/main/LICENSE).
