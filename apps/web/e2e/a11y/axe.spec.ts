import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { formatViolations, WCAG_AA_TAGS } from '../../src/test/a11y-shared.ts'
import { pages } from './pages.ts'

/**
 * Varredura axe-core completa no navegador (WCAG 2.2 A + AA), incluindo o que o jsdom
 * não consegue avaliar, como contraste de cores (1.4.3 / 1.4.11).
 *
 * Violações reprovam o teste. Itens "incomplete" (o axe não conseguiu decidir, ex.: texto
 * sobre imagem) não reprovam, mas são anexados ao relatório e listados como anotação para
 * revisão manual.
 */
for (const { name, path } of pages) {
  test(`${name}: sem violações WCAG 2.2 AA (axe)`, async ({ page }, testInfo) => {
    await page.goto(path)
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).analyze()

    await testInfo.attach('axe-violations.json', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    })
    await testInfo.attach('axe-needs-review.json', {
      body: JSON.stringify(results.incomplete, null, 2),
      contentType: 'application/json',
    })
    for (const item of results.incomplete) {
      testInfo.annotations.push({
        type: 'revisão manual',
        description: `${item.id} (${item.nodes.length}): ${item.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      })
    }

    expect(results.violations, formatViolations(results.violations)).toEqual([])
  })
}
