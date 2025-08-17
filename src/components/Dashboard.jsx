


const Dashboard = ({ students }) => {
  return (
    <div className="p-8 bg-gradient-to-r from-blue-50 to-white shadow-xl rounded-2xl mb-8 border border-gray-200">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-2">
        Welcome to Student Portal 🎓
      </h2>
      <p className="text-gray-600 text-lg">
        Total Students: <span className="font-semibold">{students.length}</span>
      </p>
    </div>
  );
};
export default Dashboard;
