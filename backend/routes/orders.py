
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from sqlalchemy import select

from extensions import db
from models.cart import CartItem
from models.order import Order, OrderItem
from models.product import Product, ProductSize
from models.user import User

orders_bp = Blueprint(
    "orders",
    __name__,
    url_prefix="/api/orders"
)


def admin_required():
    claims = get_jwt()
    return claims.get("role") == "admin"

@orders_bp.route("/checkout", methods=["POST"])
@jwt_required()
def checkout():
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}

    shipping_address = data.get("shipping_address", "").strip()
    phone = data.get("phone", "").strip()
    payment_method = data.get("payment_method", "").strip()

    if not shipping_address or not phone or not payment_method:
        return jsonify({"error": "All checkout fields are required"}), 400

    if len(phone) < 10 or len(phone) > 15 or not phone.isdigit():
        return jsonify({"error": "Enter a valid phone number"}), 400

    try:
        cart_items = db.session.execute(
            select(CartItem).where(
                CartItem.user_id == user_id
            ).with_for_update()
        ).scalars().all()

        if not cart_items:
            return jsonify({"error": "Your cart is empty"}), 400

        total_amount = 0
        order_details = []

        for item in cart_items:
            size = db.session.execute(
                select(ProductSize).where(
                    ProductSize.size_id == item.size_id
                ).with_for_update()
            ).scalar_one_or_none()

            product = db.session.get(Product, item.product_id)

            if not size or not product:
                db.session.rollback()
                return jsonify({"error": "Product or size not found"}), 404

            if size.product_id != product.product_id:
                db.session.rollback()
                return jsonify({"error": "Invalid product size"}), 400

            if item.quantity < 1 or item.quantity > size.stock_quantity:
                db.session.rollback()
                return jsonify({
                    "error": f"Insufficient stock for {product.name}, size {size.size}"
                }), 400

            price = float(product.price)
            subtotal = price * item.quantity
            total_amount += subtotal

            order_details.append({
                "item": item,
                "size": size,
                "product": product,
                "price": price
            })

        order = Order(
            user_id=user_id,
            total_amount=total_amount,
            shipping_address=shipping_address,
            phone=phone,
            payment_method=payment_method,
            status="Pending"
        )

        db.session.add(order)
        db.session.flush()

        for detail in order_details:
            item = detail["item"]
            size = detail["size"]

            order_item = OrderItem(
                order_id=order.order_id,
                product_id=item.product_id,
                size_id=item.size_id,
                quantity=item.quantity,
                price=detail["price"]
            )

            size.stock_quantity -= item.quantity
            db.session.add(order_item)
            db.session.delete(item)

        db.session.commit()

        return jsonify({
            "message": "Order placed successfully",
            "order_id": order.order_id,
            "total_amount": total_amount,
            "status": order.status
        }), 201

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Checkout failed. Please try again."}), 500



@orders_bp.route("/admin/all", methods=["GET"])
@jwt_required()
def get_all_orders():

    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403

    orders = Order.query.order_by(
        Order.created_at.desc()
    ).all()

    result = []

    for order in orders:
        user = db.session.get(User, order.user_id)

        items = OrderItem.query.filter_by(
            order_id=order.order_id
        ).all()

        order_items = []

        for item in items:
            product = db.session.get(Product, item.product_id)
            size = db.session.get(ProductSize, item.size_id)

            order_items.append({
                "product_name": product.name if product else None,
                "size": size.size if size else None,
                "quantity": item.quantity,
                "price": float(item.price)
            })

        result.append({
            "order_id": order.order_id,
            "customer_name": user.name if user else None,
            "customer_email": user.email if user else None,
            "total_amount": float(order.total_amount),
            "status": order.status,
            "shipping_address": order.shipping_address,
            "phone": order.phone,
            "payment_method": order.payment_method,
            "created_at": order.created_at.isoformat(),
            "items": order_items
        })

    return jsonify(result), 200


@orders_bp.route("/", methods=["GET"])
@jwt_required()
def get_orders():
    user_id = int(get_jwt_identity())

    orders = Order.query.filter_by(
        user_id=user_id
    ).order_by(Order.created_at.desc()).all()

    result = []

    for order in orders:
        items = OrderItem.query.filter_by(
            order_id=order.order_id
        ).all()

        order_items = []

        for item in items:
            product = Product.query.get(item.product_id)
            size = ProductSize.query.get(item.size_id)

            order_items.append({
                "product_name": product.name if product else None,
                "size": size.size if size else None,
                "quantity": item.quantity,
                "price": float(item.price)
            })

        result.append({
    "order_id": order.order_id,
    "total_amount": float(order.total_amount),
    "status": order.status,
    "shipping_address": order.shipping_address,
    "phone": order.phone,
    "payment_method": order.payment_method,
    "created_at": order.created_at.isoformat(),
    "items": order_items
})

    return jsonify(result), 200



@orders_bp.route("/cancel/<int:order_id>", methods=["PUT"])
@jwt_required()
def cancel_order(order_id):
    user_id = int(get_jwt_identity())

    try:
        order = db.session.execute(
            db.select(Order).where(
                Order.order_id == order_id,
                Order.user_id == user_id
            ).with_for_update()
        ).scalar_one_or_none()

        if not order:
            return jsonify({"error": "Order not found"}), 404

        if order.status not in ["Pending", "Confirmed"]:
            return jsonify({
                "error": "This order cannot be cancelled"
            }), 400

        items = OrderItem.query.filter_by(
            order_id=order.order_id
        ).all()

        for item in items:
            size = db.session.execute(
                db.select(ProductSize).where(
                    ProductSize.size_id == item.size_id
                ).with_for_update()
            ).scalar_one_or_none()

            if size:
                size.stock_quantity += item.quantity

        order.status = "Cancelled"

        db.session.commit()

        return jsonify({
            "message": "Order cancelled successfully",
            "order_id": order.order_id,
            "status": order.status
        }), 200

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Cancellation failed"}), 500

@orders_bp.route("/status/<int:order_id>", methods=["PUT"])
@jwt_required()
def update_order_status(order_id):

    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403

    data = request.get_json() or {}
    new_status = data.get("status")

    allowed_transitions = {
        "Pending": ["Confirmed", "Cancelled"],
        "Confirmed": ["Shipped", "Cancelled"],
        "Shipped": ["Delivered"],
        "Delivered": [],
        "Cancelled": []
    }

    try:
        order = db.session.execute(
            db.select(Order).where(
                Order.order_id == order_id
            ).with_for_update()
        ).scalar_one_or_none()

        if not order:
            return jsonify({"error": "Order not found"}), 404

        if new_status not in allowed_transitions:
            return jsonify({"error": "Invalid order status"}), 400

        if new_status not in allowed_transitions[order.status]:
            return jsonify({
                "error": "Invalid order status transition"
            }), 400

        if new_status == "Cancelled":
            items = OrderItem.query.filter_by(
                order_id=order.order_id
            ).all()

            for item in items:
                size = db.session.execute(
                    db.select(ProductSize).where(
                        ProductSize.size_id == item.size_id
                    ).with_for_update()
                ).scalar_one_or_none()

                if size:
                    size.stock_quantity += item.quantity

        order.status = new_status

        db.session.commit()

        return jsonify({
            "message": "Order status updated successfully",
            "order_id": order.order_id,
            "status": order.status
        }), 200

    except Exception:
        db.session.rollback()
        return jsonify({"error": "Failed to update order status"}), 500
