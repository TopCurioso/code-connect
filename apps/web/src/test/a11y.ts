import axe, { type AxeResults } from 'axe-core'
import { formatViolations, WCAG_AA_TAGS } from './a11y-shared'

/**
 * Roda o axe no container (jsdom). jsdom não calcula layout nem cores, então
 * `color-contrast` fica de fora aqui: ela é coberta pelos testes e2e no navegador.
 */
export async function runAxe(container: Element): Promise<AxeResults> {
  return axe.run(container, {
    runOnly: { type: 'tag', values: WCAG_AA_TAGS },
    rules: { 'color-contrast': { enabled: false } },
  })
}

export async function expectNoA11yViolations(container: Element) {
  const { violations } = await runAxe(container)
  expect(violations, formatViolations(violations)).toEqual([])
}
