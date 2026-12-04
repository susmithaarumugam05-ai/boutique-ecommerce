
import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState({
        total_users: 0,
        total_products: 0,
        total_orders: 0,
        total_revenue: 0,
        low_stock_count: 0,
        low_stock_products: []
    });
    const [orders, setOrders] = useState([]);
const [orderMessage, setOrderMessage] = useState("");
const updateOrderStatus = async (orderId, newStatus) => {
    const token = localStorage.getItem("access_token");

    try {
        await axios.put(
            `http://127.0.0.1:5000/api/orders/status/${orderId}`,
            { status: newStatus },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setOrderMessage("Order status updated successfully.");

        const response = await axios.get(
            "http://127.0.0.1:5000/api/orders/admin/all",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setOrders(response.data);

    } catch (error) {
        setOrderMessage(
            error.response?.data?.error || "Unable to update order status."
        );
    }
};

    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            const token = localStorage.getItem("access_token");

            try {
                const response = await axios.get(
                    "http://127.0.0.1:5000/api/dashboard/admin",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                const fetchOrders = async () => {
    const token = localStorage.getItem("access_token");

    try {
        const response = await axios.get(
            "http://127.0.0.1:5000/api/orders/admin/all",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setOrders(response.data);
    } catch (error) {
        setOrderMessage(
            error.response?.data?.error || "Unable to load orders."
        );
    }
};

fetchOrders();

                setDashboard(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.error || "Unable to load admin dashboard."
                );
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div className="dashboard-container">
            <h1>Admin Dashboard</h1>
            <button
    onClick={() => window.location.href = "/admin/products"}
>
    Manage Products
</button>

            {message && <p>{message}</p>}

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total Users</h3>
                    <h2>{dashboard.total_users}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Products</h3>
                    <h2>{dashboard.total_products}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Orders</h3>
                    <h2>{dashboard.total_orders}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Total Revenue</h3>
                    <h2>₹{dashboard.total_revenue}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Low Stock Items</h3>
                    <h2>{dashboard.low_stock_count}</h2>
                </div>
            </div>

            <h2>Low Stock Products</h2>

            {dashboard.low_stock_products.length === 0 ? (
                <p>No low-stock products.</p>
            ) : (
                dashboard.low_stock_products.map((item, index) => (
                    <div className="order-card" key={index}>
                        <h3>{item.product_name}</h3>
                        <p>Size: {item.size}</p>
                        <p>Available Stock: {item.stock_quantity}</p>
                    </div>
                ))
            )}
            <h2>Manage Orders</h2>

{orderMessage && <p>{orderMessage}</p>}

{orders.length === 0 ? (
    <p>No orders found.</p>
) : (
    orders.map((order) => (
        <div className="order-card" key={order.order_id}>
            <h3>Order #{order.order_id}</h3>

            <p>Customer: {order.customer_name}</p>
            <p>Email: {order.customer_email}</p>
            <p>Total: ₹{order.total_amount}</p>
            <p>Status: {order.status}</p>
            <select
    value={order.status}
    onChange={(e) =>
        updateOrderStatus(order.order_id, e.target.value)
    }
    disabled={
        order.status === "Delivered" ||
        order.status === "Cancelled"
    }
>
    {order.status === "Pending" && (
        <>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
        </>
    )}

    {order.status === "Confirmed" && (
        <>
            <option value="Confirmed">Confirmed</option>
            <option value="Shipped">Shipped</option>
            <option value="Cancelled">Cancelled</option>
        </>
    )}

    {order.status === "Shipped" && (
        <>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
        </>
    )}

    {(order.status === "Delivered" ||
        order.status === "Cancelled") && (
        <option value={order.status}>{order.status}</option>
    )}
</select>
            <p>Payment: {order.payment_method}</p>

            <h4>Items</h4>

            {order.items.map((item, index) => (
                <p key={index}>
                    {item.product_name} - {item.size} × {item.quantity}
                </p>
            ))}
        </div>
    ))
)}
        </div>
    );
}

export default AdminDashboard;
