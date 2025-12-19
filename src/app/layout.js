import "@/styles/globals.scss"
import "@/styles/backgroundStyles.scss"

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning="true"
      data-lt-installed="true"
    >
      <body>{children}</body>
    </html>
  )
}
