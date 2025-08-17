
import './App.css'
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';

const App = () => {
  const [students, setStudents] = useState([]);

  // Fetch from DummyJSON API
  useEffect(() => {
    const fetchStudents = async () => {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();

      const mapped = data.users.map((user) => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        course: "Computer Science",
        status: user.id % 2 === 0 ? "Active" : "Inactive",
      }));

      setStudents(mapped);
    };

    fetchStudents();
  }, []);

  const addStudent = (student) => {
    setStudents([...students, { id: students.length + 1, ...student }]);
  };

  return (
    <div className="max-w-5xl mx-auto p-8 space-y-8 ">
      <Dashboard students={students} />
      <StudentList students={students} />
      <AddStudent onAdd={addStudent} />
    </div>
  );
};
export default App;

