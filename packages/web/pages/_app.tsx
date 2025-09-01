import '../styles/globals.scss'
import type { AppProps } from 'next/app'
import { FiltersProvider } from '../context/FiltersContext'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <FiltersProvider>
      <Component {...pageProps} />
    </FiltersProvider>
  )
}
