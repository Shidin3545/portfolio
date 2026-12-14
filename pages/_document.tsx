import { Html, Head, Main, NextScript } from 'next/document'
import { openingBootstrap } from '@/lib/opening-bootstrap'
export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: openingBootstrap }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
