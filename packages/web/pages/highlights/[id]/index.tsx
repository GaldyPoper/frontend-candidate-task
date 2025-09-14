import { GetServerSideProps } from 'next'
import { useFetchGame } from '../../../hooks'
import { GameAndDate, Tags, RelatedGames, Likes } from '../../../components'
import router from 'next/router'

import styles from '../../../styles/HighlightDetailPage.module.scss'

type HighlightDetailPageProps = {
  id: string
}

function HighlightDetailPage({ id }: HighlightDetailPageProps) {
  const { game, loading, error } = useFetchGame(id)

  if (loading) return <div>Loading...</div> // TODO: Add page loading skeleton UI
  if (error) return <div>Error: {error}</div> // TODO: Add error state UI
  if (!game) return <div>Game not found</div> // TODO: Add game not found state UI

  return (
    <div className={styles.container}>
      <button onClick={() => router.back()} className={styles.backButton}>
        Return to highlights
      </button>
      <h1 className={styles.title}>{game.title}</h1>
      <GameAndDate game={game.game} date={game.createdAt} />
      <div className={styles.videoContainer}>
        <video
          src={game.videoUrl}
          controls
          autoPlay
          muted
          className={styles.video}
        />
      </div>
      <Tags tags={game.tags} />
      <Likes likes={game.likes || 0} id={id} />
      <RelatedGames game={game.game} id={id} />
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string }

  return {
    props: { id },
  }
}

export default HighlightDetailPage
