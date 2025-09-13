import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <>
      <Sidebar />
      <Navbar />
      <div className="main-content">
        <h1>Dashboard Overview</h1>
        <p>Welcome to the E-Commerce Admin Dashboard. All data here is currently dummy/hardcoded.</p>
      </div>
    </>
  );
};

export default Dashboard;
