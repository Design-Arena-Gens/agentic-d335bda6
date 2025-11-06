import './globals.css'

export const metadata = {
  title: 'Nexaurro - Digital Service Provider',
  description: 'Professional digital marketing, website development, UI/UX design, and business solutions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
