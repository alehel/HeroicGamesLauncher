import { useContext } from 'react'
import ContextProvider from 'frontend/state/ContextProvider'
import { useTranslation } from 'react-i18next'
import LibraryContext from 'frontend/screens/Library/LibraryContext'
import Dropdown from '../Dropdown'
import FilterOption, { FilterOptionList } from '../FilterOption'
import { Button, CountBadge, FilterSection, Icon } from 'frontend/components/UI'
import { LayoutGrid, ChevronDown } from 'lucide-react'
import './index.css'

export default function CategoryFilter() {
  const {
    customCategories,
    currentCustomCategories,
    setCurrentCustomCategories
  } = useContext(ContextProvider)
  const { setShowCategories, excludedCategories, setExcludedCategories } =
    useContext(LibraryContext)
  const { t } = useTranslation()

  const withoutExcluded = (category: string) =>
    excludedCategories.filter((cat) => cat !== category)

  const toggleCategory = (category: string) => {
    if (excludedCategories.includes(category)) {
      setExcludedCategories(withoutExcluded(category))
    } else if (currentCustomCategories.includes(category)) {
      setCurrentCustomCategories(
        currentCustomCategories.filter((cat) => cat !== category)
      )
    } else {
      setCurrentCustomCategories([...currentCustomCategories, category])
    }
  }

  // Excluded categories hide their games; a category is either included
  // (shown in currentCustomCategories) or excluded, never both.
  const toggleExcludeCategory = (category: string) => {
    if (excludedCategories.includes(category)) {
      setExcludedCategories(withoutExcluded(category))
      setCurrentCustomCategories([...currentCustomCategories, category])
    } else {
      setExcludedCategories([...excludedCategories, category])
      setCurrentCustomCategories(
        currentCustomCategories.filter((cat) => cat !== category)
      )
    }
  }

  const onlyCategory = (category: string) => {
    setExcludedCategories([])
    setCurrentCustomCategories([category])
  }

  const categoriesList = customCategories.listCategories()

  // Ignore excluded categories that were removed since they were excluded
  const activeExcludedCategories = excludedCategories.filter(
    (category) =>
      category === 'preset_uncategorized' || categoriesList.includes(category)
  )
  const selectedCount =
    currentCustomCategories.length + activeExcludedCategories.length

  const selectAll = () => {
    setExcludedCategories([])
    setCurrentCustomCategories(['preset_uncategorized'].concat(categoriesList))
  }

  const categoryRow = (label: string, value?: string) => {
    const category = value || label

    return (
      <FilterOption
        key={category}
        label={label}
        checked={
          currentCustomCategories.includes(category) ||
          excludedCategories.includes(category)
        }
        onChange={() => toggleCategory(category)}
        onOnly={() => onlyCategory(category)}
        onlyLabel={t('header.only', 'only')}
        excluded={excludedCategories.includes(category)}
        onToggleExclude={() => toggleExcludeCategory(category)}
        excludeLabel={t('header.exclude', 'exclude')}
        includeLabel={t('header.include', 'include')}
      />
    )
  }

  return (
    <Dropdown
      buttonClass="pill"
      className="categoriesFilter"
      dataTour="library-categories"
      title={
        <>
          <Icon glyph={LayoutGrid} size="md" />
          <span className="dropdownButton__label">
            {t('header.categories', 'Categories')}
          </span>
          <CountBadge
            count={selectedCount}
            label={t('header.categories_selected', {
              count: selectedCount,
              defaultValue_one: '{{count}} category selected',
              defaultValue_other: '{{count}} categories selected'
            })}
          />
          <Icon glyph={ChevronDown} size="sm" />
        </>
      }
    >
      <FilterSection>
        {categoriesList.length === 0 && (
          <p className="FilterSection__empty">
            {t(
              'header.no_categories',
              'No custom categories. Add categories using each game menu.'
            )}
          </p>
        )}
        <FilterOptionList>
          {categoriesList.map((category) => categoryRow(category))}
          {categoryRow(
            t('uncategorized', 'Uncategorized'),
            'preset_uncategorized'
          )}
        </FilterOptionList>
      </FilterSection>

      <div className="FilterActions">
        <Button variant="ghost" size="sm" onClick={() => selectAll()}>
          {t('header.select_all', 'Select all')}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowCategories(true)}
        >
          {t('categories-manager.title', 'Manage categories')}
        </Button>
      </div>
    </Dropdown>
  )
}
