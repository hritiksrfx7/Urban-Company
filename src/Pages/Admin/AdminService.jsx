import React from "react";
import {
  Search,
  Bell,
  Plus,
  Eye,
  Pencil,
  Trash2,
  SlidersHorizontal,
  ChevronDown,
  Clock,
} from "lucide-react";

const AdminServices = () => {
  const services = [
    {
      id: 1,
      name: "Home Cleaning",
      description: "Complete home cleaning service",
      price: 499,
      duration: "2-3 hours",
      status: "Active",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=100",
    },
    {
      id: 2,
      name: "Plumbing",
      description: "Professional plumbing solutions",
      price: 899,
      duration: "1-2 hours",
      status: "Active",
      image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=100",
    },
    {
      id: 3,
      name: "AC Service",
      description: "AC repair and maintenance",
      price: 599,
      duration: "1-2 hours",
      status: "Active",
      image: "https://images.unsplash.com/photo-1631545806609-3f4e6a2c4f5a?w=100",
    },
    {
      id: 4,
      name: "Electrical",
      description: "Electrical repair and installation",
      price: 799,
      duration: "1-2 hours",
      status: "Active",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100",
    },
    {
      id: 5,
      name: "Painting",
      description: "Professional painting services",
      price: 399,
      duration: "3-5 hours",
      status: "Inactive",
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f4ef]">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#193c32]">
            Services Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor all your services
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-3 bg-white rounded-xl shadow-sm text-[#193c32]">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3 bg-white p-2 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-[#193c32] text-white flex items-center justify-center font-semibold">
              A
            </div>
            <div>
              <p className="text-sm font-semibold text-[#193c32]">Admin</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-sm text-gray-500">Total Services</p>
          <h2 className="text-3xl font-bold text-[#193c32] mt-3">05</h2>
          <p className="text-xs text-gray-400 mt-2">All listed services</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-sm text-gray-500">Active Services</p>
          <h2 className="text-3xl font-bold text-green-600 mt-3">04</h2>
          <p className="text-xs text-gray-400 mt-2">Currently available</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-sm text-gray-500">Inactive Services</p>
          <h2 className="text-3xl font-bold text-red-500 mt-3">01</h2>
          <p className="text-xs text-gray-400 mt-2">Currently unavailable</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <h2 className="text-3xl font-bold text-[#c6a86b] mt-3">128</h2>
          <p className="text-xs text-gray-400 mt-2">Across all services</p>
        </div>

      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-[#193c32]">
              All Services
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              View and manage your available services
            </p>
          </div>

          <button className="flex items-center gap-2 bg-[#193c32] text-white px-5 py-3 rounded-xl text-sm font-medium">
            <Plus size={18} />
            Add New Service
          </button>
        </div>

        {/* Search */}
        <div className="flex gap-3 mb-6">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search services..."
              className="w-full pl-11 pr-4 py-3 bg-[#f8f8f6] border border-gray-200 rounded-xl outline-none text-sm"
            />
          </div>

          <button className="flex items-center gap-3 px-5 py-3 bg-[#f8f8f6] border border-gray-200 rounded-xl text-sm text-gray-600">
            <SlidersHorizontal size={16} />
            All Status
            <ChevronDown size={16} />
          </button>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">

            <thead>
              <tr className="border-b border-gray-100 text-xs uppercase text-gray-400">
                <th className="py-4 px-3 font-semibold">Service</th>
                <th className="py-4 px-3 font-semibold">Price</th>
                <th className="py-4 px-3 font-semibold">Duration</th>
                <th className="py-4 px-3 font-semibold">Status</th>
                <th className="py-4 px-3 font-semibold text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.map((service) => (
                <tr
                  key={service.id}
                  className="border-b border-gray-50 hover:bg-[#fafaf7]"
                >
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />

                      <div>
                        <p className="font-semibold text-sm text-[#193c32]">
                          {service.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-3">
                    <p className="font-semibold text-sm text-[#193c32]">
                      ₹{service.price}
                    </p>
                  </td>

                  <td className="py-4 px-3">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={15} />
                      {service.duration}
                    </div>
                  </td>

                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                        service.status === "Active"
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-500"
                      }`}
                    >
                      {service.status}
                    </span>
                  </td>

                  <td className="py-4 px-3">
                    <div className="flex justify-center items-center gap-2">
                      <button className="p-2 rounded-lg bg-blue-50 text-blue-600">
                        <Eye size={16} />
                      </button>

                      <button className="p-2 rounded-lg bg-amber-50 text-amber-600">
                        <Pencil size={16} />
                      </button>

                      <button className="p-2 rounded-lg bg-red-50 text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        <div className="flex justify-between items-center mt-5 text-sm text-gray-400">
          <p>Showing 5 of 5 services</p>
          <p>Page 1 of 1</p>
        </div>

      </div>
    </div>
  );
};

export default AdminServices;