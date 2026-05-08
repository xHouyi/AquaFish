import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin', 'vietnamese'] })

export const metadata: Metadata = {
  title: 'AquaFish - Cá Cảnh & Thủy Sinh Chuyên Nghiệp',
  description: 'Chuyên cung cấp cá cảnh, hồ cá, phụ kiện thủy sinh, thức ăn cá và dịch vụ tư vấn setup bể cá chuyên nghiệp',
  keywords: 'cá cảnh, hồ cá, thủy sinh, bể cá, phụ kiện cá cảnh, thức ăn cá',
  authors: [{ name: 'AquaFish' }],
  openGraph: {
    title: 'AquaFish - Cá Cảnh & Thủy Sinh Chuyên Nghiệp',
    description: 'Chuyên cung cấp cá cảnh, hồ cá, phụ kiện thủy sinh',
    type: 'website',
    locale: 'vi_VN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
