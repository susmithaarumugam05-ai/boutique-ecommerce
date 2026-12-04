
import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("access_token");

    const fetchOrders = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/orders/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(response.data);
        } catch (error) {
            setMessage("Unable to load orders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const cancelOrder = async (orderId) => {
        try {
            await axios.put(
                `http://127.0.0.1:5000/api/orders/cancel/${orderId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Order cancelled successfully.");
            fetchOrders();
        } catch (error) {
            setMessage(
                error.response?.data?.error || "Unable to cancel order."
            );
        }
    };

    if (loading) return <h2>Loading orders...</h2>;

    return (
        <div className="orders-container">
            <h1>My Orders</h1>

            {message && <p>{message}</p>}

            {orders.length === 0 ? (
                <p>You have not placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order.order_id}>
                        <h3>Order #{order.order_id}</h3>

                        <p>Total: ₹{order.total_amount}</p>
                        <p>Status: {order.status}</p>
                        <p>Address: {order.shipping_address}</p>
                        <p>Phone: {order.phone}</p>
                        <p>Payment: {order.payment_method}</p>

                        <h4>Products</h4>

                        {order.items?.map((item, index) => (
                            <p key={index}>
                                {item.product_name} - {item.size}
                                {" "}× {item.quantity} — ₹{item.price}
                            </p>
                        ))}

                        {["Pending", "Confirmed"].includes(order.status) && (
                            <button onClick={() => cancelOrder(order.order_id)}>
                                Cancel Order
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default Orders;
