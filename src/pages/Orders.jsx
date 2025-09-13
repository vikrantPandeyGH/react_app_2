import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([
    { id: 1, customer: "John Doe", status: "Pending", total: 120 },
    { id: 2, customer: "Jane Smith", status: "Processing", total: 200 },
    { id: 3, customer: "Bob Lee", status: "Shipped", total: 320 },
  ]);

  const [search, setSearch] = useState("");

  const updateStatus = (id) => {
    setOrders(orders.map(o => {
      if (o.id === id) {
        let nextStatus = o.status === "Pending" ? "Processing" :
                         o.status === "Processing" ? "Shipped" :
                         o.status === "Shipped" ? "Delivered" : "Delivered";
        return {...o, status: nextStatus};
      }
      return o;
    }));
  };

  const filteredOrders = orders.filter(o => o.customer.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Sidebar />
      <Navbar />
      <div className="main-content">
        <h1>Orders</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(o => (
              <tr key={o.id}>
                <td>{o.customer}</td>
                <td>${o.total}</td>
                <td>{o.status}</td>
                <td>
                  <button className="button button-primary" onClick={() => updateStatus(o.id)}>Next Status</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
