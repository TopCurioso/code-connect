import type { Result } from 'axe-core'

/**
 * WCAG 2.2 nível AA (inclui A). axe-core tagueia cada regra pela versão em que o
 * critério foi introduzido, então todas as tags até 2.2 AA precisam ser listadas.
 */
export const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

/** Formata as violações de forma legível para a saída do teste. */
export function formatViolations(violations: Result[]): string {
  return violations
    .map((v) => {
      const nodes = v.nodes
        .map((n) => `    - ${n.target.join(' ')}\n      ${n.failureSummary?.replace(/\n/g, '\n      ')}`)
        .join('\n')
      return `[${v.impact}] ${v.id}: ${v.help}\n  ${v.helpUrl}\n${nodes}`
    })
    .join('\n\n')
}
