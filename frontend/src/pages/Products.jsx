
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useParams, useLocation } from "react-router-dom";
import { getProductImage } from "../services/productImages";

const categoryCards = [
    {
        name: "Kurtis",
        image: "https://janasya.com/cdn/shop/files/JAB24KR00641.jpg?v=1756811333&width=800"
    },
    {
        name: "Tops",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700"
    },
    {
    name: "Sarees",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700"
    },
    {
        name: "Accessories",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700"
    }
];

function Products() {
    const { categoryName } = useParams();
    const location = useLocation();

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [wishlist, setWishlist] = useState([]);

    const isNewArrivals = location.pathname === "/new-arrivals";

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await axios.get(
                    "http://127.0.0.1:5000/api/products/"
                );
                setProducts(response.data);
            } catch (err) {
                setError("We couldn't load the collection. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);
    useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("focusSearch") === "1") {
        const searchInput = document.getElementById("collection-search");

        searchInput?.focus();
        searchInput?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}, []);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (categoryName) {
            result = result.filter(
                (product) =>
                    product.category?.toLowerCase() === categoryName.toLowerCase()
            );
        }

        if (search.trim()) {
            result = result.filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (isNewArrivals || sortBy === "newest") {
            result.sort((a, b) => b.product_id - a.product_id);
        } else if (sortBy === "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === "price-low") {
            result.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (sortBy === "price-high") {
            result.sort((a, b) => Number(b.price) - Number(a.price));
        }

        return result;
    }, [products, categoryName, search, sortBy, isNewArrivals]);

    const heading = categoryName
        ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1)
        : isNewArrivals
            ? "New Arrivals"
            : "The ELEGANCE Collection";

    const toggleWishlist = (productId) => {
        setWishlist((previous) =>
            previous.includes(productId)
                ? previous.filter((id) => id !== productId)
                : [...previous, productId]
        );
    };

    return (
        <div className="elegance-home">

            {!categoryName && !isNewArrivals && (
                <>
                    <section className="boutique-hero">
                        <div className="hero-copy">
                            <span className="eyebrow">THE NEW SEASON EDIT</span>
                            <h1>Tradition, with<br />a touch of elegance.</h1>
                            <p>
                                Discover thoughtfully chosen styles that bring
                                together timeless charm and modern femininity.
                            </p>
                            <Link to="/new-arrivals" className="gold-button">
                                EXPLORE THE COLLECTION
                            </Link>
                        </div>

                        <div className="hero-visual">
                            <img
                                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200"
                                alt="ELEGANCE boutique collection"
                            />
                        </div>
                    </section>

                    <section className="category-section">
                        <div className="section-title">
                            <span>CURATED FOR YOU</span>
                            <h2>Shop by Category</h2>
                            <p>Find something beautiful for every occasion.</p>
                        </div>

                        <div className="category-card-grid">
                            {categoryCards.map((category) => (
                                <Link
                                    to={`/category/${category.name.toLowerCase()}`}
                                    className="category-card"
                                    key={category.name}
                                >
                                    <img src={category.image} alt={category.name} />
                                    <div className="category-card-caption">
                                        <h3>{category.name}</h3>
                                        <span>DISCOVER MORE →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </>
            )}

            <section className="shop-collection" id="collection">
                <div className="section-title collection-title">
                    <span>ELEGANCE BOUTIQUE</span>
                    <h2>{heading}</h2>
                    <p>Pieces to love, styles to treasure.</p>
                </div>

                <div className="product-toolbar">
                    <div className="product-result-count">
                        {loading ? "Loading collection..." : `${filteredProducts.length} PRODUCTS`}
                    </div>

                    <div className="product-toolbar-controls">
                        <div className="collection-search">
                            <span>⌕</span>
                            <input
                            id="collection-search"
                                type="search"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            aria-label="Sort products"
                        >
                            <option value="featured">Featured</option>
                            <option value="newest">Newest</option>
                            <option value="name-asc">Name: A–Z</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {error && <p className="shop-error">{error}</p>}

                {loading ? (
                    <div className="product-grid">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div className="product-skeleton" key={index}>
                                <div className="skeleton-image"></div>
                                <div className="skeleton-line"></div>
                                <div className="skeleton-line short"></div>
                            </div>
                        ))}
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="empty-collection">
                        <h3>No products found</h3>
                        <p>Try another search or explore a different category.</p>
                    </div>
                ) : (
                    <div className="product-grid">
                        {filteredProducts.map((product) => (
                            <article className="premium-product-card" key={product.product_id}>
                                <div className="premium-product-image">
                                    <Link to={`/products/${product.product_id}`}>
                                        <img
                                            src={getProductImage(product)}
                                            alt={product.name}
                                            onError={(e) => {
                                                e.currentTarget.src =
                                                    "https://placehold.co/600x750/f5eee7/6d1f32?text=ELEGANCE";
                                            }}
                                        />
                                    </Link>

                                    <button
                                        className={`wishlist-button ${wishlist.includes(product.product_id) ? "wishlisted" : ""}`}
                                        onClick={() => toggleWishlist(product.product_id)}
                                        aria-label="Add to wishlist"
                                    >
                                        {wishlist.includes(product.product_id) ? "♥" : "♡"}
                                    </button>

                                    <Link
                                        to={`/products/${product.product_id}`}
                                        className="product-hover-action"
                                    >
                                        CHOOSE OPTIONS
                                    </Link>
                                </div>

                                <div className="premium-product-info">
                                    <span>{product.category}</span>
                                    <Link to={`/products/${product.product_id}`}>
                                        <h3>{product.name}</h3>
                                    </Link>
                                    <strong>₹{Number(product.price).toFixed(2)}</strong>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Products;
