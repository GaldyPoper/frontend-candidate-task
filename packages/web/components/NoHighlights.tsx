import { useContext } from 'react'
import { FiltersContext } from '../context/FiltersContext'

import styles from '../styles/NoHighlights.module.scss'

function NoHighlights() {
  const { filters } = useContext(FiltersContext)
  return (
    <p className={styles.noHighlights}>
      <span>
        Current filter conditions have no highlights. Current filter conditions
        are:
      </span>
      <span> - game: {filters.game}</span>
      <span> - tag: {filters.tag}</span>
      <span> - search by title: {filters.search}</span>
    </p>
  )
}

export { NoHighlights }
