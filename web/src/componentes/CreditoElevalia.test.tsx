import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PieElevalia } from '@/componentes/CreditoElevalia'

describe('PieElevalia', () => {
  it('enlaza a Elevalia en otra pestaña con aria-label que lo avisa', () => {
    const html = renderToStaticMarkup(<PieElevalia />)
    expect(html).toContain('Sistema desarrollado por Elevalia')
    expect(html).toContain('href="https://elevalia.com.mx"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener"')
    expect(html).toContain('abre otra pestaña')
  })
})
