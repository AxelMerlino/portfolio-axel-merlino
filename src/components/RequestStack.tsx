import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import { platformLayer, stackLayers } from '../data/portfolio'
import type { StackLayer } from '../types'
import { cn } from '../utils/cn'

const STEP_MS = 850
const last = stackLayers.length - 1
/** Ida hasta la base de datos y vuelta hasta la interfaz. */
const route = [...stackLayers.keys(), ...Array.from({ length: last }, (_, index) => last - 1 - index)]

type Trace = { status: 'idle' } | { status: 'running'; step: number } | { status: 'done' }

interface LayerProps {
  layer: StackLayer
  active: boolean
}

function Layer({ layer, active }: LayerProps) {
  return (
    <li className={cn('layer', layer.lead && 'layer-lead', active && 'is-active')}>
      <div>
        <h3 className="text-lg font-semibold">{layer.title}</h3>
        <p className="layer-note mt-0.5 text-sm">{layer.description}</p>
      </div>
      <div>
        {layer.lead ? <p className="display mb-5 text-5xl sm:text-6xl lg:text-8xl">{layer.lead}</p> : null}
        <ul aria-label={`Tecnologías de ${layer.title}`} className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium">
          {layer.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function RequestStack() {
  const [trace, setTrace] = useState<Trace>({ status: 'idle' })
  const running = trace.status === 'running'
  const activeLayer = running ? route[trace.step] : undefined

  useEffect(() => {
    if (trace.status !== 'running') {
      return
    }

    const timer = window.setTimeout(() => {
      setTrace(trace.step + 1 < route.length ? { status: 'running', step: trace.step + 1 } : { status: 'done' })
    }, STEP_MS)
    return () => window.clearTimeout(timer)
  }, [trace])

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          className="button button-quiet"
          aria-disabled={running}
          onClick={() => {
            if (!running) {
              setTrace({ status: 'running', step: 0 })
            }
          }}
        >
          <Send className="size-4" aria-hidden="true" />
          {trace.status === 'done' ? 'Enviar otro request' : 'Enviar un request'}
        </button>
        <p role="status" className="text-mint">
          {running ? (trace.step > last ? 'La respuesta vuelve' : 'El request baja por las capas') : null}
          {trace.status === 'done' ? '200 OK, la respuesta llegó a la interfaz' : null}
        </p>
      </div>

      <ol className="layers">
        {stackLayers.map((layer, index) => (
          <Layer key={layer.id} layer={layer} active={index === activeLayer} />
        ))}
      </ol>
      <ul className="mt-6">
        <Layer layer={platformLayer} active={false} />
      </ul>
    </div>
  )
}
