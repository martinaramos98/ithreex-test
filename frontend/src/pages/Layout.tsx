import { Outlet } from "react-router"

export const MainLayout: React.FC = () => {
  return (
    <main className="h-full w-full place-content-center mx-auto">
      <Outlet />
    </main>
  )
}