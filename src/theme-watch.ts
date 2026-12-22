const ATTRIBUTES = ['class', 'style', 'data-theme', 'data-preset', 'data-density']
const SCOPE = '[data-momo-theme], [data-theme]'

const watchers = new Set<() => void>()
let page: MutationObserver | undefined

function isSheet(node: Node): boolean {
  const element = node instanceof Element ? node : node.parentElement
  return element !== null && element.matches('style, link')
}

function changesTheme({ target, addedNodes, removedNodes }: MutationRecord): boolean {
  return target === document.documentElement || isSheet(target) || [...addedNodes, ...removedNodes].some(isSheet)
}

function watchPage(refresh: () => void): () => void {
  watchers.add(refresh)
  if (!page) {
    page = new MutationObserver(records => records.some(changesTheme) && watchers.forEach(run => run()))
    page.observe(document.documentElement, { attributes: true, attributeFilter: ATTRIBUTES })
    page.observe(document.head, { childList: true, subtree: true, characterData: true })
  }
  return () => {
    watchers.delete(refresh)
    if (watchers.size === 0) {
      page?.disconnect()
      page = undefined
    }
  }
}

function watchScopes(element: Element, refresh: () => void): () => void {
  const observer = new MutationObserver(refresh)
  for (let scope = element.closest(SCOPE); scope && scope !== document.documentElement; scope = scope.parentElement?.closest(SCOPE) ?? null) {
    observer.observe(scope, { attributes: true, attributeFilter: ATTRIBUTES })
    for (const sheet of scope.querySelectorAll(':scope > style')) {
      observer.observe(sheet, { childList: true, subtree: true, characterData: true })
    }
  }
  return () => observer.disconnect()
}

export function onThemeChange(element: Element, refresh: () => void): () => void {
  const scheme = matchMedia('(prefers-color-scheme: dark)')
  scheme.addEventListener('change', refresh)
  const stops = [watchPage(refresh), watchScopes(element, refresh), () => scheme.removeEventListener('change', refresh)]
  return () => stops.forEach(stop => stop())
}
