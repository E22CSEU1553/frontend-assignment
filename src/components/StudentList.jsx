import React, { useState } from "react";

const StudentList = ({ students }) => {
  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-white shadow-xl rounded-2xl mb-8 w-full">
      <h2 className="text-2xl font-bold mb-4">Students List</h2>


<div className="relative w-[95%] mb-6">

  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
    <i className="ri-search-eye-line text-gray-400 text-lg"></i>
  </div>

 
  <input
    type="text"
    placeholder="Search by name..."
    className="w-full pl-[2%] pr-4 py-2 rounded-full border border-gray-300 bg-white 
               shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 
               transition duration-300 placeholder-gray-400 hover:shadow-md"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>


 
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-blue-100 text-gray-700 uppercase text-sm">
              <th className="border p-3">ID</th>
              <th className="border p-3">Name</th>
              <th className="border p-3">Course</th>
              <th className="border p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                className="hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="border p-3">{s.id}</td>
                <td className="border p-3">{s.name}</td>
                <td className="border p-3">{s.course}</td>
                <td
                  className={`border p-3 font-semibold ${
                    s.status === "Active" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {s.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;