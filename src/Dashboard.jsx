import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, Mohammed 👋</p>
        </div>

        <input
          type="text"
          placeholder="Search..."
          className="search"
        />
      </div>

      <div className="cards">

        <div className="card">
          <h3>Total Users</h3>
          <h1>1,250</h1>
          <p>+12% this month</p>
        </div>

        <div className="card">
          <h3>Total Sales</h3>
          <h1>$18,250</h1>
          <p>+8% this month</p>
        </div>

        <div className="card">
          <h3>Orders</h3>
          <h1>320</h1>
          <p>15 Pending</p>
        </div>

        <div className="card">
          <h3>Products</h3>
          <h1>180</h1>
          <p>20 Out of Stock</p>
        </div>

      </div>

      <div className="bottom-section">

        <div className="table-box">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#1001</td>
                <td>Ajay</td>
                <td>Delivered</td>
              </tr>

              <tr>
                <td>#1002</td>
                <td>Rahul</td>
                <td>Pending</td>
              </tr>

              <tr>
                <td>#1003</td>
                <td>Priya</td>
                <td>Cancelled</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="activity">
          <h2>Recent Activity</h2>

          <ul>
            <li>✅ New User Registered</li>
            <li>🛒 New Order Received</li>
            <li>📦 Product Updated</li>
            <li>💳 Payment Successful</li>
            <li>⭐ New Review Added</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;