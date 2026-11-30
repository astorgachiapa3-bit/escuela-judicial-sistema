/** Leyenda de autoría (solo texto) y pie que la lleva. Se conserva según NOTICE y LICENSE. */
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function CreditoElevalia({ className }: { className?: string }): ReactNode {
  return (
    <a
      href="https://elevalia.com.mx"
      target="_blank"
      rel="noopener"
      aria-label="Sistema desarrollado por Elevalia (abre otra pestaña)"
      className={cn(
        'text-[11px] leading-5 text-ink-3 underline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        className,
      )}
    >
      Sistema desarrollado por Elevalia
    </a>
  )
}

/** Pie discreto, alineado a la derecha. `className` ajusta el relleno según la pantalla. */
export function PieElevalia({ className }: { className?: string }): ReactNode {
  return (
    <footer
      data-no-imprimir
      className={cn('flex justify-end px-4 py-2 sm:px-6 md:px-8', className)}
    >
      <CreditoElevalia />
    </footer>
  )
}
