import { Tldraw, Editor } from 'tldraw'
import 'tldraw/tldraw.css'
import './custom-theme.css'

/**
 * Basic Drawing App — migrated to tldraw v4.5.
 */

function handleEditorMount(editor: Editor) {
  // A-003: open-url event uses .destinationUrl (renamed from .url in v4.0)
  editor.on('open-url', (event) => {
    console.log('Opening URL:', event.destinationUrl)
    window.open(event.destinationUrl, '_blank')
  })

  // A-005: Use getter methods on editor.inputs (deprecated direct access in v4.3)
  document.addEventListener('mousemove', () => {
    const point = editor.inputs.getCurrentPagePoint()
    const isShiftDown = editor.inputs.getShiftKey()
    const isAltDown = editor.inputs.getAltKey()

    if (isShiftDown) {
      console.log('Shift+move at', point.x, point.y)
    }
    if (isAltDown) {
      console.log('Alt held')
    }
  })

  // A-006: spatialIndex removed in v4.4 — methods are now on editor directly
  editor.on('pointer-up', () => {
    const point = editor.inputs.getCurrentPagePoint()
    const shapesAtPoint = editor.getShapesAtPoint(point)
    const topShape = editor.getShapeAtPoint(point)
    console.log('Shapes at click:', shapesAtPoint.length, 'top:', topShape?.id)
  })
}

function createArrowWithLabel(editor: Editor) {
  // A-002: Arrow shapes use richText instead of text (v4.0 breaking change)
  editor.createShape({
    type: 'arrow',
    props: {
      richText: 'Label on arrow',
      start: { x: 100, y: 100 },
      end: { x: 300, y: 200 },
    },
  })

  const arrows = editor.getCurrentPageShapes().filter((s) => s.type === 'arrow')
  for (const arrow of arrows) {
    if (arrow.type === 'arrow') {
      console.log('Arrow label:', arrow.props.richText)
    }
  }
}

export default function App() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      {/* A-007, A-008: cameraOptions/textOptions moved into options object (v4.4) */}
      <Tldraw
        onMount={handleEditorMount}
        options={{
          camera: {
            isLocked: false,
            wheelBehavior: 'zoom',
            zoomSpeed: 1,
            zoomSteps: [0.1, 0.25, 0.5, 1, 2, 4, 8],
          },
          text: {
            maxAutoSize: 500,
          },
        }}
      />
    </div>
  )
}

export { createArrowWithLabel }
