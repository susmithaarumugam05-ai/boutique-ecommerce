
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from extensions import db
from models.cart import CartItem
from models.product import ProductSize

cart_bp = Blueprint(
    "cart",
    __name__,
    url_prefix="/api/cart"
)


@cart_bp.route("/add", methods=["POST"])
@jwt_required()
def add_to_cart():
    data = request.get_json() or {}

    product_id = data.get("product_id")
    size_id = data.get("size_id")
    quantity = data.get("quantity", 1)

    if not product_id or not size_id:
        return jsonify({"error": "Product and size are required"}), 400

    if type(quantity) is not int or quantity < 1:
        return jsonify({"error": "Quantity must be at least 1"}), 400

    size = ProductSize.query.filter_by(
        size_id=size_id,
        product_id=product_id
    ).first()

    if not size:
        return jsonify({"error": "Invalid product size"}), 404

    if size.stock_quantity < quantity:
        return jsonify({"error": "Insufficient stock"}), 400

    user_id = int(get_jwt_identity())

    cart_item = CartItem.query.filter_by(
        user_id=user_id,
        product_id=product_id,
        size_id=size_id
    ).first()

    if cart_item:
        new_quantity = cart_item.quantity + quantity

        if new_quantity > size.stock_quantity:
            return jsonify({"error": "Requested quantity exceeds available stock"}), 400

        cart_item.quantity = new_quantity
    else:
        cart_item = CartItem(
            user_id=user_id,
            product_id=product_id,
            size_id=size_id,
            quantity=quantity
        )
        db.session.add(cart_item)

    db.session.commit()

    return jsonify({
        "message": "Product added to cart successfully",
        "quantity": cart_item.quantity
    }), 201


@cart_bp.route("/", methods=["GET"])
@jwt_required()
def get_cart():
    user_id = int(get_jwt_identity())

    cart_items = CartItem.query.filter_by(
        user_id=user_id
    ).all()

    result = []
    total = 0

    from models.product import Product

    for item in cart_items:
        product = Product.query.get(item.product_id)
        size = ProductSize.query.get(item.size_id)

        subtotal = float(product.price) * item.quantity
        total += subtotal

        result.append({
            "cart_item_id": item.cart_item_id,
            "product_id": product.product_id,
            "product_name": product.name,
            "image": product.image,
            "price": float(product.price),
            "size": size.size,
            "quantity": item.quantity,
            "stock_quantity": size.stock_quantity,
            "subtotal": subtotal
        })

    return jsonify({
        "items": result,
        "total": total
    }), 200





@cart_bp.route("/update/<int:cart_item_id>", methods=["PUT"])
@jwt_required()
def update_cart(cart_item_id):
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}

    quantity = data.get("quantity")

    if type(quantity) is not int or quantity < 1:
        return jsonify({"error": "Quantity must be at least 1"}), 400

    item = CartItem.query.filter_by(
        cart_item_id=cart_item_id,
        user_id=user_id
    ).first()

    if not item:
        return jsonify({"error": "Cart item not found"}), 404

    size = ProductSize.query.get(item.size_id)

    if quantity > size.stock_quantity:
        return jsonify({"error": "Requested quantity exceeds available stock"}), 400

    item.quantity = quantity
    db.session.commit()

    return jsonify({
        "message": "Cart quantity updated successfully",
        "quantity": item.quantity
    }), 200


@cart_bp.route("/remove/<int:cart_item_id>", methods=["DELETE"])
@jwt_required()
def remove_from_cart(cart_item_id):
    user_id = int(get_jwt_identity())

    item = CartItem.query.filter_by(
        cart_item_id=cart_item_id,
        user_id=user_id
    ).first()

    if not item:
        return jsonify({"error": "Cart item not found"}), 404

    db.session.delete(item)
    db.session.commit()

    return jsonify({
        "message": "Product removed from cart successfully"
    }), 200


