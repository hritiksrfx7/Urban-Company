import axios from 'axios';
import React, { useState,useEffect } from 'react'

const AdminCustomer = () => {
  const [customers,setCustomers] = useState([]);
  const[search,setSearch] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/users/all")
      .then((res) => {
        setCustomers(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.log("Customers fetch error:", err);
      });
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    `${customer.fullName || ""} ${customer.email || ""} ${customer.id || ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );
  return (
   <>
    
    
    <div className="min-h-screen bg-gray-50 p-6">
  {/* Header */}
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
    <div>
                  <h1 className="text-2xl font-bold text-gray-800">
              Customers Management
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage and track all registered customers
            </p>
    </div>

    
  </div>

  {/* Stats */}
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
    {[
      { title: "Total Bookings", value: customers.length, color: "text-blue-600", icon: "📋" },
      { title: "Pending", value: "180", color: "text-yellow-600", icon: "⏳" },
      { title: "Completed", value: "950", color: "text-green-600", icon: "✓" },
      { title: "Cancelled", value: "120", color: "text-red-600", icon: "✕" },
    ].map((item, index) => (
      <div key={index} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">{item.title}</p>
          <span className="text-xl">{item.icon}</span>
        </div>
        <h2 className={`text-2xl font-bold mt-3 ${item.color}`}>
          {item.value}
        </h2>
      </div>
    ))}
  </div>

  {/* Filters */}
  <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm mb-6">
    <div className="flex flex-col lg:flex-row gap-4 justify-between">
      <input
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
        type="text"
        placeholder="Search by customer or booking ID..."
        className="border border-gray-200 rounded-lg px-4 py-2.5 w-full lg:w-96 outline-none focus:ring-2 focus:ring-blue-100"
      />

      <div className="flex flex-wrap gap-3">
        <select className="border border-gray-200 rounded-lg px-4 py-2.5 text-gray-600 outline-none">
          <option>All Status</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <select className="border border-gray-200 rounded-lg px-4 py-2.5 text-gray-600 outline-none">
          <option>All Services</option>
          <option>Home Cleaning</option>
          <option>Plumbing</option>
          <option>AC Service</option>
          <option>Electrical</option>
        </select>

        <button className="border border-gray-200 rounded-lg px-4 py-2.5 text-gray-600 hover:bg-gray-50">
          Export
        </button>
      </div>
    </div>
  </div>

  {/* Bookings Table */}
  <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="p-5 border-b border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800">All Bookings</h2>
      <p className="text-sm text-gray-500 mt-1">Recent booking records</p>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left min-w-225">
        <thead className="bg-gray-50 text-gray-500 text-sm">
          <tr>
            <th className="px-6 py-4 font-medium">Booking ID</th>
            <th className="px-6 py-4 font-medium">Customer</th>
            <th className="px-6 py-4 font-medium">Service</th>
            <th className="px-6 py-4 font-medium">Date & Time</th>
            <th className="px-6 py-4 font-medium">Amount</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 text-sm">
          {[
            { id: "#BK1025", name: "Rahul Sharma", email: "rahul@gmail.com", service: "Home Cleaning", date: "14 Nov 2026", time: "10:00 AM", amount: "₹499", status: "Completed" },
            { id: "#BK1024", name: "Aman Verma", email: "aman@gmail.com", service: "Plumbing", date: "14 Nov 2026", time: "12:30 PM", amount: "₹899", status: "Pending" },
            { id: "#BK1023", name: "Priya Singh", email: "priya@gmail.com", service: "AC Service", date: "13 Nov 2026", time: "02:00 PM", amount: "₹599", status: "Confirmed" },
            { id: "#BK1022", name: "Rohit Kumar", email: "rohit@gmail.com", service: "Electrical", date: "13 Nov 2026", time: "04:00 PM", amount: "₹799", status: "Cancelled" },
            { id: "#BK1021", name: "Neha Gupta", email: "neha@gmail.com", service: "Painting", date: "12 Nov 2026", time: "11:00 AM", amount: "₹699", status: "Completed" },
          ].map((booking, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-semibold text-blue-600">{booking.id}</td>

              <td className="px-6 py-4">
                <p className="font-medium text-gray-800">{booking.name}</p>
                <p className="text-xs text-gray-500 mt-1">{booking.email}</p>
              </td>

              <td className="px-6 py-4 text-gray-700">{booking.service}</td>

              <td className="px-6 py-4">
                <p className="text-gray-700">{booking.date}</p>
                <p className="text-xs text-gray-500 mt-1">{booking.time}</p>
              </td>

              <td className="px-6 py-4 font-semibold text-gray-800">{booking.amount}</td>

              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  booking.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : booking.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : booking.status === "Confirmed"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-red-100 text-red-700"
                }`}>
                  {booking.status}
                </span>
              </td>

              <td className="px-6 py-4">
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-5 border-t border-gray-100">
      <p className="text-sm text-gray-500">Showing 1–5 of 1,250 bookings</p>

      <div className="flex gap-2">
        <button className="border rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">
          Previous
        </button>
        <button className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm">
          1
        </button>
        <button className="border rounded-lg px-4 py-2 text-sm hover:bg-gray-50">2</button>
        <button className="border rounded-lg px-4 py-2 text-sm hover:bg-gray-50">3</button>
        <button className="border rounded-lg px-3 py-2 text-sm hover:bg-gray-50">
          Next
        </button>
      </div>
    </div>
  </div>
</div>
   </>
  )
}

export default AdminCustomer
