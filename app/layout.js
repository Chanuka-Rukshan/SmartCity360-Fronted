import './globals.css'
import Sidebar from '../components/Sidebar'

export const metadata = {
  title: 'SmartCity360 | Admin',
  description: 'Smart City Management System',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8 bg-slate-950">
          {children}
        </main>
      </body>
    </html>
  )
}