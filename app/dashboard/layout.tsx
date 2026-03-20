import { AppProvider } from '@/lib/app-context'
import { AppSidebar } from '@/components/app-sidebar'
import { AppNavbar } from '@/components/app-navbar'
import { DisruptionModal } from '@/components/disruption-modal'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex flex-1 flex-col pl-64">
          <AppNavbar />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
      <DisruptionModal />
    </AppProvider>
  )
}
