import bcrypt
import getpass

password = getpass.getpass("Enter admin password: ")

hashed_password = bcrypt.hashpw(
    password.encode("utf-8"),
    bcrypt.gensalt()
)

print("\nHashed password:")
print(hashed_password.decode("utf-8"))