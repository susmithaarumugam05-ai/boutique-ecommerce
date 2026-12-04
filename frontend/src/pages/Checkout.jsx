
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {
    const [shippingAddress, setShippingAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    useEffect(() => {
    const checkCart = async () => {
        const token = localStorage.getItem("access_token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/cart/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.data.items || response.data.items.length === 0) {
                navigate("/cart");
            }
        } catch (error) {
            console.error("Unable to verify cart:", error);
        }
    };

    checkCart();
}, [navigate]);

    const handleCheckout = async (e) => {
        e.preventDefault();
        setMessage("");

        const token = localStorage.getItem("access_token");

        if (!token) {
            setMessage("Please login before checkout.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                "http://127.0.0.1:5000/api/orders/checkout",
                {
                    shipping_address: shippingAddress,
                    phone,
                    payment_method: paymentMethod
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            navigate(`/order-confirmation/${response.data.order_id}`);

        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                "Checkout failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="premium-checkout-page">
            <div className="premium-checkout-card">

                <div className="checkout-heading">
                    <p className="checkout-brand">ELEGANCE</p>
                    <h1>Checkout</h1>
                    <p>Complete your order with us</p>
                </div>

                <form onSubmit={handleCheckout}>

                    <div className="checkout-form-group">
                        <label htmlFor="shipping-address">
                            SHIPPING ADDRESS
                        </label>

                        <textarea
                            id="shipping-address"
                            value={shippingAddress}
                            onChange={(e) =>
                                setShippingAddress(e.target.value)
                            }
                            placeholder="Enter your complete delivery address"
                            rows={4}
                            required
                        />
                    </div>

                    <div className="checkout-form-group">
                        <label htmlFor="checkout-phone">
                            PHONE NUMBER
                        </label>

                        <input
                            id="checkout-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter your phone number"
                            pattern="[0-9]{10,15}"
                            title="Enter a valid phone number with 10 to 15 digits"
                            required
                        />
                    </div>

                    <div className="checkout-form-group">
                        <label htmlFor="payment-method">
                            PAYMENT METHOD
                        </label>

                        <select
                            id="payment-method"
                            value={paymentMethod}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                            required
                        >
                            <option value="Cash on Delivery">
                                Cash on Delivery
                            </option>
                            <option value="Demo Payment">
                                Demo Payment
                            </option>
                        </select>
                    </div>

                    {message && (
                        <p className="checkout-message">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="checkout-place-button"
                        disabled={loading}
                    >
                        {loading ? "PLACING ORDER..." : "PLACE ORDER"}
                    </button>

                </form>

                <p className="checkout-note">
                    Thank you for choosing ELEGANCE.
                </p>

            </div>
        </div>
    );
}

export default Checkout;
