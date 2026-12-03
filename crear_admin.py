"""
Crea (o muestra el hash para) la cuenta de ADMINISTRADOR. Es la única vía para tener rol 'admin'.
Uso:
  python crear_admin.py                 -> pide nombre, correo y contraseña e inserta en Supabase
  python crear_admin.py --solo-hash     -> solo imprime el hash para usarlo en el SQL Editor
"""
import os, sys, getpass
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

load_dotenv()
solo_hash = "--solo-hash" in sys.argv
password = getpass.getpass("Contraseña del admin (mín. 12 caracteres): ")
if len(password) < 12:
    sys.exit("La contraseña debe tener al menos 12 caracteres.")
hash_ = generate_password_hash(password)
if solo_hash:
    print("\nHash:\n" + hash_)
    sys.exit()

from supabase import create_client
nombre = input("Nombre: ").strip() or "Administrador"
correo = input("Correo: ").strip().lower()
sb = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_KEY"])
sb.table("users").insert({"nombre": nombre, "correo": correo,
                          "password_hash": hash_, "rol": "admin"}).execute()
print(f"Administrador {correo} creado.")
