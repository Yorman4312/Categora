import { Sidebar } from "../dashboard/components/Sidebar"
import { Outlet } from "react-router-dom"
import { useAuthTimer } from "../dashboard/services/useAuthTimer"

export const Layaout = () => {
  useAuthTimer()

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Fixed position */}
      <div className="fixed left-0 top-0 h-full z-30">
        <Sidebar />
      </div>

      {/* Main Content - Offset by sidebar width */}
      <div className="flex-1 ml-16 md:ml-72 transition-all duration-300">
        <main className="min-h-screen">
          <div className="p-4 md:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}




