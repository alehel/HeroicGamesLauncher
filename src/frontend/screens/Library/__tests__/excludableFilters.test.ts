import {
  applyExcludableFilter,
  parseExcludedFilters
} from '../excludableFilters'

describe('excludable filters', () => {
  const items = [1, 2, 3, 4]
  const isEven = (n: number) => n % 2 === 0

  it('leaves the list untouched when the filter is off', () => {
    expect(applyExcludableFilter(items, false, false, isEven)).toEqual(items)
    expect(applyExcludableFilter(items, false, true, isEven)).toEqual(items)
  })

  it('keeps only matching items when the filter is on', () => {
    expect(applyExcludableFilter(items, true, false, isEven)).toEqual([2, 4])
  })

  it('keeps only non-matching items when the filter is excluded', () => {
    expect(applyExcludableFilter(items, true, true, isEven)).toEqual([1, 3])
  })

  it('parses stored excluded filters, dropping unknown values', () => {
    expect(parseExcludedFilters(null)).toEqual([])
    expect(parseExcludedFilters('not json')).toEqual([])
    expect(parseExcludedFilters('{"installed":true}')).toEqual([])
    expect(
      parseExcludedFilters('["installed","bogus","favourites",3]')
    ).toEqual(['installed', 'favourites'])
  })
})
