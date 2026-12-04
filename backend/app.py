
from flask import Flask, jsonify
from flask_cors import CORS
from sqlalchemy import text



from config import Config
from extensions import db, jwt

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

db.init_app(app)
jwt.init_app(app)

# Register database models
import models.user
import models.password_reset

# Register authentication routes
from routes.auth import auth_bp
app.register_blueprint(auth_bp)

# Register product routes
from routes.products import products_bp
app.register_blueprint(products_bp)

from routes.cart import cart_bp
app.register_blueprint(cart_bp)

from routes.orders import orders_bp
app.register_blueprint(orders_bp)

from routes.dashboard import dashboard_bp
app.register_blueprint(dashboard_bp)


@app.route("/")
def home():
    return jsonify({
        "message": "Boutique E-commerce API is running!"
    })


@app.route("/health")
def health():
    try:
        with db.engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return jsonify({
            "status": "success",
            "database": "connected"
        }), 200

    except Exception as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
