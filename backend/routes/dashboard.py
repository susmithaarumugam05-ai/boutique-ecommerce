from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from sqlalchemy import func

from extensions import db
from models.order import Order, OrderItem

from flask_jwt_extended import get_jwt
from models.user import User
from models.product import Product, ProductSize


dashboard_bp = Blueprint(
    "dashboard",
    __name__,
    url_prefix="/api/dashboard"
)


@dashboard_bp.route("/customer", methods=["GET"])
@jwt_required()
def customer_dashboard():

    user_id = int(get_jwt_identity())

    total_orders = Order.query.filter_by(
        user_id=user_id
    ).count()

    total_spent = db.session.query(
        func.coalesce(func.sum(Order.total_amount), 0)
    ).filter(
        Order.user_id == user_id,
        Order.status != "Cancelled"
    ).scalar()

    recent_orders = Order.query.filter_by(
        user_id=user_id
    ).order_by(
        Order.created_at.desc()
    ).limit(5).all()

    recent_purchases = []

    for order in recent_orders:

        items = OrderItem.query.filter_by(
            order_id=order.order_id
        ).all()

        recent_purchases.append({
            "order_id": order.order_id,
            "total_amount": float(order.total_amount),
            "status": order.status,
            "created_at": order.created_at.isoformat(),
            "items_count": len(items)
        })

    return jsonify({
        "total_orders": total_orders,
        "total_spent": float(total_spent),
        "recent_purchases": recent_purchases
    }), 200

def admin_required():
    claims = get_jwt()
    return claims.get("role") == "admin"


@dashboard_bp.route("/admin", methods=["GET"])
@jwt_required()
def admin_dashboard():

    if not admin_required():
        return jsonify({"error": "Admin access required"}), 403

    total_users = User.query.count()

    total_products = Product.query.count()

    total_orders = Order.query.count()

    total_revenue = db.session.query(
        func.coalesce(func.sum(Order.total_amount), 0)
    ).filter(
        Order.status != "Cancelled"
    ).scalar()

    low_stock_items = ProductSize.query.filter(
        ProductSize.stock_quantity <= 5
    ).all()

    low_stock_products = []

    for item in low_stock_items:

        product = Product.query.get(item.product_id)

        low_stock_products.append({
            "product_id": product.product_id,
            "product_name": product.name,
            "size": item.size,
            "stock_quantity": item.stock_quantity
        })

    return jsonify({
        "total_users": total_users,
        "total_products": total_products,
        "total_orders": total_orders,
        "total_revenue": float(total_revenue),
        "low_stock_count": len(low_stock_products),
        "low_stock_products": low_stock_products
    }), 200