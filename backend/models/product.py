
from extensions import db


class Category(db.Model):
    __tablename__ = "categories"

    category_id = db.Column(db.Integer, primary_key=True)
    category_name = db.Column(db.String(100), unique=True, nullable=False)


class Product(db.Model):
    __tablename__ = "products"

    product_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    image = db.Column(db.String(255))
    category_id = db.Column(
        db.Integer,
        db.ForeignKey("categories.category_id")
    )


class ProductSize(db.Model):
    __tablename__ = "product_sizes"

    size_id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(
        db.Integer,
        db.ForeignKey("products.product_id"),
        nullable=False
    )
    size = db.Column(
        db.Enum("S", "M", "L", "XL", "ONE SIZE"),
        nullable=False
    )
    stock_quantity = db.Column(db.Integer, nullable=False, default=0)
