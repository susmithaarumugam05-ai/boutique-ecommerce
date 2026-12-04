
from extensions import db


class CartItem(db.Model):
    __tablename__ = "cart_items"

    cart_item_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.user_id"),
        nullable=False
    )
    product_id = db.Column(
        db.Integer,
        db.ForeignKey("products.product_id"),
        nullable=False
    )
    size_id = db.Column(
        db.Integer,
        db.ForeignKey("product_sizes.size_id"),
        nullable=False
    )
    quantity = db.Column(db.Integer, nullable=False)
