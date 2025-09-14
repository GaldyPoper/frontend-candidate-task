import styles from '../styles/Tags.module.scss'

function Tags({ tags }: { tags: string[] }) {
  return (
    <p className={styles.tags}>
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </p>
  )
}

export { Tags }
