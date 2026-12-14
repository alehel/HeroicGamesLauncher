import type { ExcludableFilter } from 'frontend/types'

export const excludableFilters: ExcludableFilter[] = [
  'favourites',
  'installed',
  'updates',
  'steamOwned',
  'offline',
  'thirdParty',
  'free'
]

export function isExcludableFilter(value: unknown): value is ExcludableFilter {
  return excludableFilters.includes(value as ExcludableFilter)
}

/**
 * Reads the list of excluded filters from storage, dropping anything that is
 * not (or no longer) a filter that can be excluded.
 */
export function parseExcludedFilters(
  stored: string | null
): ExcludableFilter[] {
  try {
    const parsed: unknown = JSON.parse(stored || '[]')
    return Array.isArray(parsed) ? parsed.filter(isExcludableFilter) : []
  } catch {
    return []
  }
}

/**
 * Applies a display filter that can be reversed.
 * - When the filter is off, the list is returned untouched.
 * - When it is on, only items matching `predicate` are kept.
 * - When it is on and excluded, only items NOT matching `predicate` are kept.
 */
export function applyExcludableFilter<T>(
  items: T[],
  enabled: boolean,
  excluded: boolean,
  predicate: (item: T) => boolean
): T[] {
  if (!enabled) return items
  return items.filter((item) => predicate(item) !== excluded)
}
