import './globals.css'
import { Amiri } from 'next/font/google'

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['latin'],
})

export const metadata = {
  title: 'Form Pendaftaran Maulid',
  description: 'Formulir pendaftaran lomba Maulid Nabi Muhammad SAW',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${amiri.className} min-h-screen bg-pattern flex items-center justify-center p-4`}>
        {children}
      </body>
    </html>
  )
}
