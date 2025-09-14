import styles from '../styles/FilterSelect.module.scss'

type FilterSelectProps = {
  options: string[]
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  defaultOption: string
}

function FilterSelect({ options, onChange, defaultOption }: FilterSelectProps) {
  return (
    <select onChange={onChange} className={styles.select}>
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
