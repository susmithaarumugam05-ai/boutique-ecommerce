
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { getProductImage } from "../services/productImages";
import { useCart } from "../context/CartContext";

function Cart() {
    const [cart, setCart] = useState({ items: [], total: 0 });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const { fetchCartCount } = useCart();


    const token = localStorage.getItem("access_token");

    const fetchCart = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/cart/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCart(response.data);
        } catch (error) {
            setMessage("Unable to load cart. Please login again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (cartItemId, newQuantity) => {
    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
        return;
    }

    const selectedItem = cart.items.find(
        (item) => item.cart_item_id === cartItemId
    );

    if (!selectedItem) return;

    if (newQuantity > selectedItem.stock_quantity) {
        setMessage(
            `Only ${selectedItem.stock_quantity} items available in stock.`
        );
        return;
    }

    try {
        await axios.put(
            `http://127.0.0.1:5000/api/cart/update/${cartItemId}`,
            { quantity: newQuantity },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setMessage("");
        await fetchCart();
        await fetchCartCount();

    } catch (error) {
        setMessage(
            error.response?.data?.error ||
            "Unable to update quantity."
        );
    }
};
    const removeItem = async (cartItemId) => {
        try {
            await axios.delete(
                `http://127.0.0.1:5000/api/cart/remove/${cartItemId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Product removed from your bag.");
await fetchCart();
await fetchCartCount();

        } catch (error) {
            setMessage("Unable to remove product.");
        }
    };

    if (loading) {
        return <h2>Loading your bag...</h2>;
    }

    return (
        <section className="cart-container">

            <div className="cart-heading">
                <p>ELEGANCE BOUTIQUE</p>
                <h1>Your Shopping Bag</h1>
                <span>{cart.items.length} items in your bag</span>
            </div>

            {message && (
                <p className="cart-message">{message}</p>
            )}

            {cart.items.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your bag is waiting for something beautiful.</h2>
                    <p>Explore our latest boutique collection.</p>

                    <Link to="/" className="continue-shopping">
                        CONTINUE SHOPPING
                    </Link>
                </div>
            ) : (
                <div className="cart-layout">

                    <div className="cart-items">

                        {cart.items.map((item) => (
                            <article
                                className="cart-item"
                                key={item.cart_item_id}
                            >

                                <Link
                                    to={`/products/${item.product_id}`}
                                    className="cart-image-link"
                                >
                                    <img
                                        src={getProductImage({
    product_id: item.product_id
})}
                                        alt={item.product_name}
                                        className="cart-product-image"
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                "https://placehold.co/300x375/f5e9e9/873f5a?text=ELEGANCE";
                                        }}
                                    />
                                </Link>

                                <div className="cart-item-info">

                                    <h3>{item.product_name}</h3>

                                    <p>Size: {item.size}</p>

                                    <p>
                                        Price: ₹
                                        {Number(item.price).toFixed(2)}
                                    </p>

                                    <div className="cart-quantity-group">
                                        <label>QUANTITY</label>

                                        <div className="cart-quantity">
                                            <button
                                                type="button"
                                                disabled={item.quantity <= 1}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.cart_item_id,
                                                        item.quantity - 1
                                                    )
                                                }
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                disabled={item.quantity >= item.stock_quantity}
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.cart_item_id,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <strong className="cart-subtotal">
                                        Subtotal: ₹
                                        {Number(item.subtotal).toFixed(2)}
                                    </strong>

                                    <button
                                        type="button"
                                        className="remove-cart-item"
                                        onClick={() =>
                                            removeItem(item.cart_item_id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>
                            </article>
                        ))}

                    </div>

                    <aside className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <strong>
                                ₹{Number(cart.total).toFixed(2)}
                            </strong>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <strong>Calculated at checkout</strong>
                        </div>

                        <div className="cart-total">
                            <span>Total</span>
                            <strong>
                                ₹{Number(cart.total).toFixed(2)}
                            </strong>
                        </div>

                        <Link
                            to="/checkout"
                            className="checkout-button"
                        >
                            PROCEED TO CHECKOUT
                        </Link>

                        <Link to="/" className="continue-link">
                            CONTINUE SHOPPING
                        </Link>

                    </aside>
                </div>
            )}
        </section>
    );
}

export default Cart;
