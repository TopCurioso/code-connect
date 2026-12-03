import { expect, test, type Page } from '@playwright/test'
import { pages } from './pages.ts'

/**
 * Critérios WCAG 2.2 AA que o axe não verifica (ou verifica só em parte) e que dá
 * para automatizar no navegador. Não substituem a revisão manual.
 */

type Focused = { label: string; focusVisible: boolean; inViewport: boolean }

/** Percorre a página com Tab e devolve a sequência de elementos focados (para no 1º repetido). */
async function tabThrough(page: Page, max = 50): Promise<Focused[]> {
  const visited: Focused[] = []
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab')
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null
      if (!el || el === document.body) return null
      if (el.dataset.a11yVisited === 'true') return 'repeat'
      el.dataset.a11yVisited = 'true'

      // 2.4.7: compara o estilo com foco vs. sem foco para detectar um indicador visível.
      const snapshot = (s: CSSStyleDeclaration) =>
        [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.color].join('|')
      const focused = getComputedStyle(el)
      const withFocus = snapshot(focused)
      const outlineVisible = focused.outlineStyle !== 'none' && parseFloat(focused.outlineWidth) > 0
      el.blur()
      const withoutFocus = snapshot(getComputedStyle(el))
      el.focus({ preventScroll: true })

      const r = el.getBoundingClientRect()
      const name = el.getAttribute('aria-label') || el.textContent?.trim() || el.getAttribute('name') || el.id
      return {
        label: `${el.tagName.toLowerCase()} "${name}"`,
        focusVisible: outlineVisible || withFocus !== withoutFocus,
        // 2.4.11: o elemento focado precisa estar ao menos parcialmente visível.
        inViewport: r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth,
      }
    })
    if (info === null || info === 'repeat') break
    visited.push(info)
  }
  return visited
}

/** Elementos com overflow oculto cujo conteúdo de texto não cabe (texto cortado). */
function findClippedText() {
  return [...document.querySelectorAll('body *')].filter((el): el is HTMLElement => el instanceof HTMLElement)
    .filter((el) => {
      const s = getComputedStyle(el)
      const clips = ['hidden', 'clip'].includes(s.overflowX) || ['hidden', 'clip'].includes(s.overflowY)
      return (
        clips &&
        el.innerText.trim().length > 0 &&
        (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
      )
    })
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`)
}

for (const { name, path } of pages) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
    })

    test('2.1.1 todos os controles interativos são alcançáveis por teclado', async ({ page }) => {
      const focusable = await page
        .locator('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')
        .filter({ visible: true })
        .count()
      const visited = await tabThrough(page)
      expect(visited.length, `alcançados por Tab: ${visited.map((v) => v.label).join(', ')}`).toBe(focusable)
    })

    test('2.4.7 todo elemento focado tem indicador de foco visível', async ({ page }) => {
      const visited = await tabThrough(page)
      const missing = visited.filter((v) => !v.focusVisible).map((v) => v.label)
      expect(missing, 'elementos sem indicador de foco').toEqual([])
    })

    test('2.4.11 o elemento focado não fica fora da área visível', async ({ page }) => {
      const visited = await tabThrough(page)
      const hidden = visited.filter((v) => !v.inViewport).map((v) => v.label)
      expect(hidden, 'elementos focados fora da tela').toEqual([])
    })

    test('1.4.10 reflow: sem rolagem horizontal a 320px de largura', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 256 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, 'pixels de rolagem horizontal').toBeLessThanOrEqual(0)
    })

    test('1.4.4 texto a 200% não gera rolagem horizontal nem corta conteúdo', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, 'pixels de rolagem horizontal').toBeLessThanOrEqual(0)
      expect(await page.evaluate(findClippedText), 'elementos com texto cortado').toEqual([])
    })

    test('1.4.12 espaçamento de texto ampliado não corta conteúdo', async ({ page }) => {
      await page.addStyleTag({
        content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
                  p { margin-bottom: 2em !important; }`,
      })
      expect(await page.evaluate(findClippedText), 'elementos com texto cortado').toEqual([])
    })

    test('2.5.8 alvos de clique têm ao menos 24x24px (ou espaçamento equivalente)', async ({ page }) => {
      const small = await page.evaluate(() => {
        const targets = [
          ...document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [role="button"]'),
        ].filter((el) => el.getClientRects().length > 0)
        const rects = targets.map((el) => el.getBoundingClientRect())
        return targets
          .map((el, i) => ({ el, r: rects[i] }))
          .filter(({ el, r }) => {
            if (r.width >= 24 && r.height >= 24) return false
            // Exceção "inline": link dentro de uma frase.
            if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') return false
            // Exceção de espaçamento: círculo de 24px centrado no alvo não pode tocar outro alvo.
            const cx = r.left + r.width / 2
            const cy = r.top + r.height / 2
            return rects.some((o, j) => {
              const other = targets[j]
              if (other === el || other.contains(el) || el.contains(other)) return false
              const nx = Math.max(o.left, Math.min(cx, o.right))
              const ny = Math.max(o.top, Math.min(cy, o.bottom))
              return Math.hypot(nx - cx, ny - cy) < 12
            })
          })
          .map(({ el, r }) => {
            const name = el.getAttribute('aria-label') || el.textContent?.trim() || el.id
            return `${el.tagName.toLowerCase()} "${name}" ${Math.round(r.width)}x${Math.round(r.height)}`
          })
      })
      expect(small, 'alvos pequenos demais sem espaçamento suficiente').toEqual([])
    })
  })
}
