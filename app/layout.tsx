import "@/app/globals.css"

export const metadata = {
  title: 'ProfiClean.md',
  description: 'ProfiClean admin panel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
