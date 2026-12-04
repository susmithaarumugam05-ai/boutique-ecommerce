
import re
import bcrypt
import secrets
import hashlib
from datetime import datetime, timedelta

from models.password_reset import PasswordResetToken

from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)

from extensions import db
from models.user import User

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"error": "Invalid email format"}), 400

    if len(password) < 8:
        return jsonify({"error": "Password must be at least 8 characters"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already registered"}), 409

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    user = User(
        name=name,
        email=email,
        password_hash=hashed_password,
        role="customer"
    )

    try:
        db.session.add(user)
        db.session.commit()
        return jsonify({
            "message": "Registration successful",
            "user_id": user.user_id
        }), 201
    except Exception:
        db.session.rollback()
        return jsonify({"error": "Registration failed"}), 500


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.checkpw(
        password.encode("utf-8"),
        user.password_hash.encode("utf-8")
    ):
        return jsonify({"error": "Invalid email or password"}), 401

    access_token = create_access_token(
        identity=str(user.user_id),
        additional_claims={"role": user.role}
    )

    return jsonify({
        "message": "Login successful",
        "access_token": access_token,
        "user": {
            "user_id": user.user_id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }), 200


@auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():

    user_id = int(get_jwt_identity())

    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "user_id": user.user_id,
        "name": user.name,
        "email": user.email,
        "role": user.role
    }), 200


@auth_bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_profile():

    user_id = int(get_jwt_identity())

    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    data = request.get_json() or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()

    if not name or not email:
        return jsonify({
            "error": "Name and email are required"
        }), 400

    if not re.match(r"^[\w.-]+@[\w.-]+\.\w+$", email):
        return jsonify({
            "error": "Invalid email format"
        }), 400

    existing_user = User.query.filter(
        User.email == email,
        User.user_id != user_id
    ).first()

    if existing_user:
        return jsonify({
            "error": "Email already registered"
        }), 409

    user.name = name
    user.email = email

    try:
        db.session.commit()

        return jsonify({
            "message": "Profile updated successfully",
            "user": {
                "user_id": user.user_id,
                "name": user.name,
                "email": user.email,
                "role": user.role
            }
        }), 200

    except Exception:
        db.session.rollback()
        return jsonify({
            "error": "Failed to update profile"
        }), 500

@auth_bp.route("/forgot-password", methods=["POST"])

def forgot_password():

    data = request.get_json() or {}
    email = data.get("email", "").strip().lower()

    if not email:
        return jsonify({"error": "Email is required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({
            "message": "If the account exists, a reset process has been initiated"
        }), 200

    token = secrets.token_urlsafe(32)

    token_hash = hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()

    reset_record = PasswordResetToken(
        user_id=user.user_id,
        token_hash=token_hash,
        expires_at=datetime.utcnow() + timedelta(minutes=15),
        used=False
    )

    try:
        db.session.add(reset_record)
        db.session.commit()

        return jsonify({
            "message": "Password reset token generated successfully",
            "reset_token": token
        }), 200

    except Exception:
        db.session.rollback()
        return jsonify({
            "error": "Failed to generate reset token"
        }), 500

@auth_bp.route("/reset-password", methods=["POST"])
def reset_password():

    data = request.get_json() or {}

    email = data.get("email", "").strip().lower()
    token = data.get("token", "").strip()
    new_password = data.get("new_password", "")

    if not email or not token or not new_password:
        return jsonify({
            "error": "Email, token and new password are required"
        }), 400

    if len(new_password) < 8:
        return jsonify({
            "error": "Password must be at least 8 characters"
        }), 400

    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"error": "Invalid reset request"}), 400

    token_hash = hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()

    reset_record = PasswordResetToken.query.filter_by(
        user_id=user.user_id,
        token_hash=token_hash,
        used=False
    ).first()

    if not reset_record:
        return jsonify({"error": "Invalid or already used token"}), 400

    if reset_record.expires_at < datetime.utcnow():
        return jsonify({"error": "Reset token has expired"}), 400

    try:
        hashed_password = bcrypt.hashpw(
            new_password.encode("utf-8"),
            bcrypt.gensalt()
        )

        user.password_hash = hashed_password.decode("utf-8")
        reset_record.used = True

        db.session.commit()

        return jsonify({
            "message": "Password reset successfully"
        }), 200

    except Exception:
        db.session.rollback()
        return jsonify({
            "error": "Failed to reset password"
        }), 500

    
