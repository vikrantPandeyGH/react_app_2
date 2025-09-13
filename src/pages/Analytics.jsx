import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Analytics = () => {
  const data = [
    { title: "Total Sales", value: "$12,340" },
    { title: "Total Orders", value: "150" },
    { title: "Total Customers", value: "87" },
    { title: "Low Stock Products", value: "5" },
  ];

  return (
    <>
      <Sidebar />
      <Navbar />
      <div className="main-content">
        <h1>Analytics</h1>
        <div className="analytics-cards">
          {data.map((d, i) => (
            <div key={i} className="analytics-card">
              <h3>{d.title}</h3>
              <p>{d.value}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Analytics;
