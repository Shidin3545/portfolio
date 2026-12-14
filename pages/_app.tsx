import type { AppProps } from 'next/app'
import '@fontsource/caveat/latin-500.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@/styles/globals.css'
import { Layout } from '@/components/Notebook'
import { useEffect } from 'react'
export default function App({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    const dismiss = () => window.dispatchEvent(new Event('notebook:navigate'))
    router.events.on('routeChangeStart', dismiss)
    return () => router.events.off('routeChangeStart', dismiss)
  }, [router.events])
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  )
}
