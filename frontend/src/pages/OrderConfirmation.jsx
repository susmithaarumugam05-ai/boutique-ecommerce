
import { Link, useParams } from "react-router-dom";

function OrderConfirmation() {
    const { id } = useParams();

    return (
        <div className="confirmation-container">
            <h1>Order Placed Successfully!</h1>

            <p>Thank you for shopping with us.</p>

            <h3>Your Order ID: #{id}</h3>

            <p>Your order status is Pending.</p>

            <Link to="/orders">
                View My Orders
            </Link>

            <br />

            <Link to="/">
                Continue Shopping
            </Link>
        </div>
    );
}

export default OrderConfirmation;
