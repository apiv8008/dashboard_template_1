import { Routes, Route } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { Overview } from '@/pages/Overview'
import { Analytics } from '@/pages/Analytics'
import { Placeholder } from '@/pages/Placeholder'
import { Settings } from '@/pages/Settings'

const pages: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview of key metrics and recent activity' },
  '/analytics': { title: 'Analytics', subtitle: 'Deep dive into performance data' },
  '/reports': { title: 'Reports', subtitle: 'Generated reports and exports' },
  '/risk': { title: 'Risk', subtitle: 'Risk exposure and compliance monitoring' },
  '/settings': { title: 'Settings', subtitle: 'Preferences and configuration' },
}

function AppLayout({ children, path }: { children: React.ReactNode; path: string }) {
  const page = pages[path] || { title: 'Dashboard' }
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Header title={page.title} subtitle={page.subtitle} />
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout path="/"><Overview /></AppLayout>} />
      <Route path="/analytics" element={<AppLayout path="/analytics"><Analytics /></AppLayout>} />
      <Route path="/reports" element={<AppLayout path="/reports"><Placeholder title="Reports" /></AppLayout>} />
      <Route path="/risk" element={<AppLayout path="/risk"><Placeholder title="Risk Overview" /></AppLayout>} />
      <Route path="/settings" element={<AppLayout path="/settings"><Settings /></AppLayout>} />
    </Routes>
  )
}
