import React, { useState } from "react";


const AddStudent = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("Active");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !course) return;
    onAdd({ name, course, status });
    setName("");
    setCourse("");
    setStatus("Active");
  };

  return (
    <div className="p-8 bg-gradient-to-r from-white to-blue-50 shadow-xl rounded-2xl ">
      <h2 className="text-2xl font-extrabold mb-6 text-gray-800 text-center">
        Add New Student Entry
      </h2>


    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
        <input
          type="text"
          placeholder="Student Name"
          className="flex-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          className="flex-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <select
          className="flex-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition duration-300 shadow-md"
      >
        Add Student
      </button>
    </form>

    </div>
  );
};


export default AddStudent;