import { Tldraw, Editor } from 'tldraw'
import 'tldraw/tldraw.css'
import './custom-theme.css'

/**
 * Basic Drawing App — uses tldraw v4.0 patterns.
 *
 * Migration targets:
 * - A-001: CSS vars without --tl- prefix (in custom-theme.css)
 * - A-002: Arrow .props.text instead of .richText
 * - A-003: open-url event .url instead of .destinationUrl
 * - A-005: editor.inputs direct property access
 * - A-006: editor.spatialIndex usage
 * - A-007/A-008: cameraOptions/textOptions as direct props
 */

function handleEditorMount(editor: Editor) {
  // A-003: Using old .url property on open-url event
  editor.on('open-url', (event) => {
    console.log('Opening URL:', event.url)
    window.open(event.url, '_blank')
  })

  // A-005: Direct property access on editor.inputs (deprecated in v4.3)
  document.addEventListener('mousemove', () => {
    const point = editor.inputs.currentPagePoint
    const isShiftDown = editor.inputs.shiftKey
    const isAltDown = editor.inputs.altKey

    if (isShiftDown) {
      console.log('Shift+move at', point.x, point.y)
    }
    if (isAltDown) {
      console.log('Alt held')
    }
  })

  // A-006: Using editor.spatialIndex (removed in v4.4)
  editor.on('pointer-up', () => {
    const point = editor.inputs.currentPagePoint
    const shapesAtPoint = editor.spatialIndex.getShapesAtPoint(point)
    const topShape = editor.spatialIndex.getShapeAtPoint(point)
    console.log('Shapes at click:', shapesAtPoint.length, 'top:', topShape?.id)
  })
}

function createArrowWithLabel(editor: Editor) {
  // A-002: Using old .text property on arrow shapes
  editor.createShape({
    type: 'arrow',
    props: {
      text: 'Label on arrow',
      start: { x: 100, y: 100 },
      end: { x: 300, y: 200 },
    },
  })

  // Read arrow label using old property name
  const arrows = editor.getCurrentPageShapes().filter((s) => s.type === 'arrow')
  for (const arrow of arrows) {
    if (arrow.type === 'arrow') {
      console.log('Arrow label:', arrow.props.text)
    }
  }
}

export default function App() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      {/* A-007, A-008: cameraOptions and textOptions as direct props */}
      <Tldraw
        onMount={handleEditorMount}
        cameraOptions={{
          isLocked: false,
          wheelBehavior: 'zoom',
          zoomSpeed: 1,
          zoomSteps: [0.1, 0.25, 0.5, 1, 2, 4, 8],
        }}
        textOptions={{
          maxAutoSize: 500,
        }}
      />
    </div>
  )
}

export { createArrowWithLabel }
