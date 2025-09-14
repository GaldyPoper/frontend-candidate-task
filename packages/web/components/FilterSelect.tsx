import styles from '../styles/FilterSelect.module.scss'

type FilterSelectProps = {
  options: string[]
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  defaultOption: string
  value?: string
}

function FilterSelect({
  options,
  onChange,
  defaultOption,
  value,
}: FilterSelectProps) {
  return (
    <select onChange={onChange} className={styles.select} value={value}>
      <option value="">{defaultOption}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}

export { FilterSelect }
