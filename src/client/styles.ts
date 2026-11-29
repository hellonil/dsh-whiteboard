/** Mount the canvas and panel styles for the life of the plugin. */

// Vendored from @excalidraw/excalidraw 0.18.1 dist/prod/index.css, with its local
// font faces removed. The package export has no condition the client CSS resolver can select.
import excalidrawCss from './excalidraw.css?inline'
import boardCss from './board.css?inline'

/**
 * Add both stylesheets to the document for this plugin activation.
 * @returns a disposer that removes both sheets.
 */
export function installWhiteboardStyles(): () => void {
  const tag = document.createElement('style')
  tag.dataset.pluginCss = 'dsh-whiteboard-excalidraw'
  tag.textContent = `${excalidrawCss}\n${boardCss}`
  document.head.appendChild(tag)
  return () => { tag.remove() }
}
