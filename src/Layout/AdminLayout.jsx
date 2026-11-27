import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../Pages/Admin/AdminSidebar'

const AdminLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f5f4ef]">

      <AdminSidebar />

      <main className="flex-1 min-w-0 overflow-y-auto p-5">
        <Outlet />
      </main>

    </div>
  )
}

export default AdminLayout