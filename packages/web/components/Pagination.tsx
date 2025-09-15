import { Meta } from '@monorepo/shared/types'

import styles from '../styles/Pagination.module.scss'

type PaginationProps = {
  meta: Meta
  onPageChange: (page: number) => void
  currentPage: number
}

function Pagination({ meta, onPageChange, currentPage }: PaginationProps) {
  return (
    <>
      {meta.totalPages > 1 ? (
        <div className={styles.pagination}>
          {Array.from({ length: meta.totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => onPageChange(index + 1)}
              className={`${styles.button} ${
                currentPage === index + 1 ? styles.active : ''
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      ) : null}
    </>
  )
}

export { Pagination }
