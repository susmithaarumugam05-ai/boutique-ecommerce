
import { useEffect, useState } from "react";
import axios from "axios";

function CustomerDashboard() {
    const [dashboard, setDashboard] = useState({
        total_orders: 0,
        total_spent: 0,
        recent_purchases: []
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            const token = localStorage.getItem("access_token");

            try {
                const response = await axios.get(
                    "http://127.0.0.1:5000/api/dashboard/customer",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setDashboard(response.data);
            } catch (error) {
                setMessage("Unable to load dashboard.");
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div className="dashboard-container">
            <h1>My Dashboard</h1>

            {message && <p>{message}</p>}

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total Orders</h3>
                    <h2>{dashboard.total_orders}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Spent</h3>
                    <h2>₹{dashboard.total_spent}</h2>
                </div>
            </div>

            <h2>Recent Purchases</h2>

            {dashboard.recent_purchases.length === 0 ? (
                <p>No purchases yet.</p>
            ) : (
                dashboard.recent_purchases.map((order) => (
                    <div className="order-card" key={order.order_id}>
                        <h3>Order #{order.order_id}</h3>
                        <p>Amount: ₹{order.total_amount}</p>
                        <p>Status: {order.status}</p>
                        <p>Items: {order.items_count}</p>
                        <p>Date: {new Date(order.created_at).toLocaleString()}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default CustomerDashboard;
