
from flask import Blueprint, jsonify, request

from models.product import Product, Category, ProductSize
from flask_jwt_extended import jwt_required, get_jwt
from extensions import db


products_bp = Blueprint(
    "products",
    __name__,
    url_prefix="/api/products"
)


def admin_required():
    claims = get_jwt()
    return claims.get("role") == "admin"


@products_bp.route("/", methods=["GET"])
def get_products():
    search = request.args.get("search", "").strip()
    category_id = request.args.get("category_id", type=int)

    query = Product.query

    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))

    if category_id:
        query = query.filter(Product.category_id == category_id)

    products = query.all()
    result = []

    for product in products:
        category = Category.query.get(product.category_id)

        sizes = ProductSize.query.filter_by(
            product_id=product.product_id
        ).all()

        result.append({
            "product_id": product.product_id,
            "name": product.name,
            "description": product.description,
            "price": float(product.price),
            "image": product.image,
            "category": category.category_name if category else None,
            "sizes": [
                {
                    "size_id": size.size_id,
                    "size": size.size,
                    "stock_quantity": size.stock_quantity
                }
                for size in sizes
            ]
        })

    return jsonify(result), 200


@products_bp.route("/<int:product_id>", methods=["GET"])
def get_product(product_id):
    product = Product.query.get(product_id)

    if not product:
        return jsonify({"error": "Product not found"}), 404

    category = Category.query.get(product.category_id)

    sizes = ProductSize.query.filter_by(
        product_id=product.product_id
    ).all()

    return jsonify({
        "product_id": product.product_id,
        "name": product.name,
        "description": product.description,
        "price": float(product.price),
        "image": product.image,
        "category": category.category_name if category else None,
        "sizes": [
            {
                "size_id": size.size_id,
                "size": size.size,
                "stock_quantity": size.stock_quantity
            }
            for size in sizes
        ]
    }), 200


@products_bp.route("/", methods=["POST"])
@jwt_required()
def add_product():

    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403

    data = request.get_json() or {}

    name = data.get("name", "").strip()
    description = data.get("description", "")
    price = data.get("price")
    image = data.get("image")
    category_id = data.get("category_id")
    sizes = data.get("sizes", [])

    if not name or price is None or not category_id or not sizes:
        return jsonify({"error": "All required fields must be provided"}), 400

    try:
        price = float(price)

        if price < 0:
            return jsonify({"error": "Price cannot be negative"}), 400

        category = Category.query.get(category_id)

        if not category:
            return jsonify({"error": "Invalid category"}), 404

        if not isinstance(sizes, list):
            return jsonify({"error": "Sizes must be a list"}), 400

        allowed_sizes = ["S", "M", "L", "XL"]

        for item in sizes:
            if not isinstance(item, dict):
                return jsonify({"error": "Invalid size data"}), 400

            if item.get("size") not in allowed_sizes:
                return jsonify({"error": "Invalid size"}), 400

            if type(item.get("stock_quantity")) is not int or item["stock_quantity"] < 0:
                return jsonify({"error": "Stock cannot be negative"}), 400

        if len({item["size"] for item in sizes}) != len(sizes):
            return jsonify({"error": "Duplicate sizes are not allowed"}), 400

        product = Product(
            name=name,
            description=description,
            price=price,
            image=image,
            category_id=category_id
        )

        db.session.add(product)
        db.session.flush()

        for item in sizes:
            db.session.add(ProductSize(
                product_id=product.product_id,
                size=item["size"],
                stock_quantity=item["stock_quantity"]
            ))

        db.session.commit()

        return jsonify({
            "message": "Product added successfully",
            "product_id": product.product_id
        }), 201

    except (ValueError, TypeError):
        db.session.rollback()
        return jsonify({"error": "Invalid product data"}), 400

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Failed to add product"}), 500


@products_bp.route("/<int:product_id>", methods=["PUT"])
@jwt_required()
def update_product(product_id):

    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403

    product = Product.query.get(product_id)

    if not product:
        return jsonify({"error": "Product not found"}), 404

    data = request.get_json() or {}

    try:
        name = data.get("name", product.name)
        description = data.get("description", product.description)
        price = data.get("price", product.price)
        image = data.get("image", product.image)
        category_id = data.get("category_id", product.category_id)

        if not isinstance(name, str) or not name.strip():
            return jsonify({"error": "Product name is required"}), 400

        price = float(price)

        if price < 0:
            return jsonify({"error": "Price cannot be negative"}), 400

        category = Category.query.get(category_id)

        if not category:
            return jsonify({"error": "Invalid category"}), 404

        sizes = data.get("sizes")

        if sizes is not None:
            if not isinstance(sizes, list) or not sizes:
                return jsonify({"error": "At least one size is required"}), 400

            allowed_sizes = ["S", "M", "L", "XL", "ONE SIZE"]
            existing_sizes = {
                size.size: size
                for size in ProductSize.query.filter_by(
                    product_id=product_id
                ).all()
            }

            requested_sizes = set()

            for item in sizes:
                if not isinstance(item, dict):
                    return jsonify({"error": "Invalid size data"}), 400

                size_name = item.get("size")
                stock = item.get("stock_quantity")

                if size_name not in allowed_sizes:
                    return jsonify({"error": "Invalid size"}), 400

                if size_name in requested_sizes:
                    return jsonify({"error": "Duplicate sizes are not allowed"}), 400

                if type(stock) is not int or stock < 0:
                    return jsonify({"error": "Stock cannot be negative"}), 400

                requested_sizes.add(size_name)

            for item in sizes:
                size_name = item["size"]
                stock = item["stock_quantity"]

                if size_name in existing_sizes:
                    existing_sizes[size_name].stock_quantity = stock
                else:
                    db.session.add(ProductSize(
                        product_id=product_id,
                        size=size_name,
                        stock_quantity=stock
                    ))

            
        product.name = name.strip()
        product.description = description
        product.price = price
        product.image = image
        product.category_id = category_id

        db.session.commit()

        return jsonify({
            "message": "Product updated successfully",
            "product_id": product.product_id
        }), 200

    except (ValueError, TypeError):
        db.session.rollback()
        return jsonify({"error": "Invalid product data"}), 400

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Failed to update product"}), 500

