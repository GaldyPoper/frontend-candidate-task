import Link from 'next/link'
import type { Highlight } from '@monorepo/shared/types'

export default function HighlightCard({ highlight }: { highlight: Highlight }) {
  return (
    <Link href={`/highlights/${highlight.id}`} >
      {/* TODO: Add thumbnail image with lazy loading */}
      
      <div>
        {/* TODO: Display title */}
        
        {/* TODO: Display tags */}
        
        {/* TODO: Display game and date */}
      </div>
    </Link>
  )
}
