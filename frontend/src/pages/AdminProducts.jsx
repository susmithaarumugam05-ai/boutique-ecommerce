import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminProducts.css";

function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");
    const [editingProductId, setEditingProductId] = useState(null);
    const [name, setName] = useState("");
const [description, setDescription] = useState("");
const [price, setPrice] = useState("");
const [categoryId, setCategoryId] = useState("1");
const [image, setImage] = useState("");
const [size, setSize] = useState("ONE SIZE");
const [stock, setStock] = useState("10");
    useEffect(() => {
    const fetchProducts = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/products/"
            );

            setProducts(response.data);
        } catch (error) {
    console.log("ADD PRODUCT ERROR:", error.response?.data || error);

    setMessage(
        JSON.stringify(error.response?.data || error.message)
    );
}
    };

    fetchProducts();
}, []);
const handleAddProduct = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");

    try {
        await axios.post(
            "http://127.0.0.1:5000/api/products/",
            {
                name,
                description,
                price: Number(price),
                category_id: Number(categoryId),
                image,
                sizes: [
                    {
                        size,
                        stock_quantity: Number(stock)
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setMessage("Product added successfully!");

        setName("");
        setDescription("");
        setPrice("");
        setCategoryId("1");
        setImage("");
        setSize("ONE SIZE");
        setStock("10");

        const response = await axios.get(
            "http://127.0.0.1:5000/api/products/"
        );

        setProducts(response.data);

    } catch (error) {
        setMessage(
            error.response?.data?.error || "Unable to add product."
        );
    }
};
const handleUpdateProduct = async (productId) => {
    const token = localStorage.getItem("access_token");

    try {
        await axios.put(
            `http://127.0.0.1:5000/api/products/${productId}`,
            {
                name,
                description,
                price: Number(price),
                category_id: Number(categoryId),
                image,
                sizes: [
                    {
                        size,
                        stock_quantity: Number(stock)
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setMessage("Product updated successfully!");

        const response = await axios.get(
            "http://127.0.0.1:5000/api/products/"
        );

        setProducts(response.data);

    } catch (error) {
        console.log("UPDATE PRODUCT ERROR:", error.response?.data || error);
        setMessage(
            error.response?.data?.error || "Unable to update product."
        );
    }
};

   return (
    <div className="dashboard-container">
        <h1>Manage Products</h1>
        
        <div className="admin-product-form">
    <h2>Add New Product</h2>

    <form
    onSubmit={(e) => {
        if (editingProductId) {
            e.preventDefault();
            handleUpdateProduct(editingProductId);
        } else {
            handleAddProduct(e);
        }
    }}
    className="product-form"
>
    <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
    />

    <textarea
        placeholder="Product Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
    />

    <input
        type="number"
        placeholder="Price"
        min="0"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
    />

    <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
    >
        <option value="1">Sarees</option>
        <option value="2">Tops</option>
        <option value="3">Kurtis</option>
        <option value="4">Accessories</option>
    </select>

    <input
        type="text"
        placeholder="Image filename (e.g. kurti-01.jpg)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        required
    />

    <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
    >
        <option value="ONE SIZE">ONE SIZE</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
    </select>

    <input
        type="number"
        placeholder="Stock Quantity"
        min="0"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
    />

   <button type="submit">
    {editingProductId ? "Update Product" : "Add Product"}
</button>
</form>
</div>

        {message && <p>{message}</p>}

        {products.length === 0 ? (
    <p>No products found.</p>
) : (
    products.map((product) => (
        <div className="order-card" key={product.product_id}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>

            <button
                onClick={() => {
                    setEditingProductId(product.product_id);
                    setName(product.name);
                    setDescription(product.description || "");
                    setPrice(product.price);
                    setCategoryId(
                        product.category === "Sarees" ? "1" :
                        product.category === "Tops" ? "2" :
                        product.category === "Kurtis" ? "3" : "4"
                    );
                    setImage(product.image || "");
                    setSize(product.sizes?.[0]?.size || "ONE SIZE");
                    setStock(
                        String(product.sizes?.[0]?.stock_quantity ?? 0)
                    );
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                }}
            >
                Edit Product
            </button>
        </div>
    ))
)}
    </div>
);
}

export default AdminProducts;