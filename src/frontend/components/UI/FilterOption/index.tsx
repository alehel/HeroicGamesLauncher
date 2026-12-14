import { KeyboardEvent, ReactNode } from 'react'
import classNames from 'classnames'
import { X } from 'lucide-react'
import Checkbox from '../Checkbox'
import Icon from '../Icon'
import './index.css'

interface FilterOptionListProps {
  children: ReactNode
  className?: string
}

export function FilterOptionList({
  children,
  className
}: FilterOptionListProps) {
  return (
    <ul className={classNames('FilterOptionList', className)}>{children}</ul>
  )
}

interface FilterOptionProps {
  label: string
  checked: boolean
  onChange: () => void
  onOnly?: () => void
  onlyLabel?: string
  /** The option is reversed: it hides what it matches instead. */
  excluded?: boolean
  /** Toggles `excluded`. The exclude action is only shown when given. */
  onToggleExclude?: () => void
  excludeLabel?: string
  includeLabel?: string
}

export default function FilterOption({
  label,
  checked,
  onChange,
  onOnly,
  onlyLabel,
  excluded = false,
  onToggleExclude,
  excludeLabel,
  includeLabel
}: FilterOptionProps) {
  const isExcluded = checked && excluded
  const toggleExcludeLabel = isExcluded ? includeLabel : excludeLabel

  const handleKeyDown = (event: KeyboardEvent<HTMLLabelElement>) => {
    const isNativeToggle =
      event.key === ' ' && (event.target as HTMLElement).tagName === 'INPUT'
    if ((event.key === 'Enter' || event.key === ' ') && !isNativeToggle) {
      event.preventDefault()
      onChange()
    }
  }

  return (
    <li
      className={classNames('FilterOption', {
        'FilterOption--excluded': isExcluded
      })}
    >
      <label className="FilterOption__label" onKeyDown={handleKeyDown}>
        <Checkbox
          size="small"
          checked={checked}
          onChange={onChange}
          checkedIcon={
            isExcluded ? (
              <span className="Checkbox__box Checkbox__box--excluded">
                <Icon glyph={X} />
              </span>
            ) : undefined
          }
          inputProps={
            isExcluded && excludeLabel
              ? { 'aria-label': `${excludeLabel}: ${label}` }
              : undefined
          }
        />
        <span className="FilterOption__name">{label}</span>
      </label>
      {onToggleExclude && toggleExcludeLabel && (
        <button
          type="button"
          className="FilterOption__action FilterOption__exclude"
          aria-label={`${toggleExcludeLabel}: ${label}`}
          aria-pressed={isExcluded}
          onClick={onToggleExclude}
        >
          {toggleExcludeLabel}
        </button>
      )}
      {onOnly && onlyLabel && (
        <button
          type="button"
          className="FilterOption__action FilterOption__only"
          aria-label={`${onlyLabel}: ${label}`}
          onClick={onOnly}
        >
          {onlyLabel}
        </button>
      )}
    </li>
  )
}
