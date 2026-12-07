"""
Servidor CECYTO Vial (Flask + Supabase).
- Todo el almacenamiento está en Supabase (PostgreSQL); ya no se usa MySQL.
- Roles: 'admin' (panel /admin) y 'usuario' (sitio principal /).
- La SERVICE ROLE KEY solo se lee del entorno (.env) y nunca llega al navegador.
"""
import os
import re
import secrets
from datetime import date, datetime, timedelta, timezone
from functools import wraps

from dotenv import load_dotenv
from flask import (Flask, request, session, redirect, url_for, render_template,
                   jsonify, flash, send_from_directory, abort)
from postgrest.exceptions import APIError
from supabase import create_client
from werkzeug.security import generate_password_hash, check_password_hash

load_dotenv()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# --- Configuración ---------------------------------------------------------
SUPABASE_URL = os.environ.get("SUPABASE_URL", "").strip()
SUPABASE_SERVICE_KEY = os.environ.get("SUPABASE_SERVICE_KEY", "").strip()
if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
    raise RuntimeError("Faltan SUPABASE_URL y SUPABASE_SERVICE_KEY en el archivo .env")

# Cliente único de Supabase con la service role key (solo servidor).
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

# static_folder=None: NO se expone la carpeta del proyecto (app.py, .env, etc.).
# Solo se sirven explícitamente css/, js/ y assets/ (ver rutas más abajo).
app = Flask(__name__, static_folder=None)
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(32)
app.permanent_session_lifetime = timedelta(hours=8)
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.environ.get("COOKIE_SECURE") == "1",   # pon COOKIE_SECURE=1 solo en producción (HTTPS)
)
# En producción con HTTPS, activa también: SESSION_COOKIE_SECURE=True


# --- Utilidades ------------------------------------------------------------
def login_required(view):
    """Exige sesión iniciada."""
    @wraps(view)
    def wrapped(*args, **kwargs):
        if "user_id" not in session:
            if request.path.startswith("/api/"):
                return jsonify(error="Sesión requerida."), 401
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped


def admin_required(view):
    """Solo rol 'admin'. Se revalida contra la base de datos en cada petición."""
    @wraps(view)
    @login_required
    def wrapped(*args, **kwargs):
        try:
            res = (supabase.table("users").select("rol")
                   .eq("id", session["user_id"]).limit(1).execute())
            ok = bool(res.data) and res.data[0]["rol"] == "admin"
        except APIError:
            ok = False
        if not ok:
            abort(403)
        return view(*args, **kwargs)
    return wrapped


def start_session(user):
    session.clear()
    session["user_id"] = user["id"]
    session["user_name"] = user["nombre"]
    session["rol"] = user["rol"]
    session.permanent = True


def landing_for(rol):
    """Destino tras iniciar sesión según el rol."""
    return url_for("admin_panel") if rol == "admin" else url_for("home")


# --- Archivos estáticos (solo carpetas públicas) ---------------------------
@app.get("/css/<path:name>")
def static_css(name):
    return send_from_directory(os.path.join(BASE_DIR, "css"), name)


@app.get("/js/<path:name>")
def static_js(name):
    return send_from_directory(os.path.join(BASE_DIR, "js"), name)


@app.get("/assets/<path:name>")
def static_assets(name):
    return send_from_directory(os.path.join(BASE_DIR, "assets"), name)


# --- Sitio principal (usuarios) --------------------------------------------
@app.get("/")
@login_required
def home():
    if session.get("rol") == "admin":
        return redirect(url_for("admin_panel"))
    return send_from_directory(BASE_DIR, "index.html")


# --- Registro público: SIEMPRE crea rol 'usuario' ---------------------------
@app.route("/registro", methods=["GET", "POST"])
def register():
    if request.method == "GET":
        return render_template("auth.html", mode="register")
    nombre = request.form.get("name", "").strip()
    correo = request.form.get("email", "").strip().lower()
    password = request.form.get("password", "")
    if not nombre or len(nombre) > 100 or not correo or len(password) < 10:
        flash("Completa los campos. La contraseña debe tener al menos 10 caracteres.")
        return render_template("auth.html", mode="register"), 400
    try:
        res = supabase.table("users").insert({
            "nombre": nombre,
            "correo": correo,
            "password_hash": generate_password_hash(password),
            "rol": "usuario",            # fijo: el formulario nunca decide el rol
        }).execute()
        start_session(res.data[0])
        return redirect(url_for("home"))
    except APIError as e:
        if getattr(e, "code", "") == "23505":
            flash("Ese correo ya tiene una cuenta. Inicia sesión o recupera tu contraseña.")
            return render_template("auth.html", mode="register"), 409
        flash("No se pudo completar el registro. Revisa la conexión con Supabase.")
        return render_template("auth.html", mode="register"), 503
    except Exception:
        flash("No se pudo completar el registro. Revisa la conexión con Supabase.")
        return render_template("auth.html", mode="register"), 503


# --- Login: valida contra Supabase y redirige según rol ---------------------
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        if "user_id" in session:
            return redirect(landing_for(session.get("rol")))
        return render_template("auth.html", mode="login")
    correo = request.form.get("email", "").strip().lower()
    password = request.form.get("password", "")
    try:
        res = (supabase.table("users").select("id,nombre,rol,password_hash")
               .eq("correo", correo).limit(1).execute())
        user = res.data[0] if res.data else None
    except Exception:
        flash("No se pudo conectar con la base de datos.")
        return render_template("auth.html", mode="login"), 503
    if user and check_password_hash(user["password_hash"], password):
        start_session(user)
        return redirect(landing_for(user["rol"]))
    flash("Correo o contraseña incorrectos.")
    return render_template("auth.html", mode="login"), 401


@app.post("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.route("/recuperar", methods=["GET", "POST"])
def recover():
    if request.method == "POST":
        flash("Si el correo pertenece a una cuenta, recibirás instrucciones. La entrega por correo requiere configurar SMTP.")
    return render_template("auth.html", mode="recover")


# --- Panel de administrador (solo rol 'admin') ------------------------------
@app.get("/admin")
@admin_required
def admin_panel():
    try:
        users = (supabase.table("users")
                 .select("id,nombre,correo,rol,fecha_registro")   # sin password_hash
                 .order("fecha_registro", desc=True).limit(1000).execute().data)
        feedback = (supabase.table("citizen_feedback")
                    .select("*, users(nombre,correo)")
                    .order("fecha", desc=True).limit(1000).execute().data)
    except Exception:
        users, feedback = [], []
        flash("No se pudieron leer los datos de Supabase.")
    # Multas: se leen aparte para que el panel siga funcionando si aún no se creó la tabla.
    try:
        multas = (supabase.table("fines").select("*, users(nombre,correo)")
                  .order("fecha", desc=True).limit(1000).execute().data)
    except Exception:
        multas = []
        flash("La tabla de multas todavía no existe. Ejecuta supabase_multas.sql en Supabase.")
    opiniones = [f for f in feedback if f["tipo"] == "opinion"]
    propuestas = [f for f in feedback if f["tipo"] == "propuesta"]
    ratings = [f["calificacion"] for f in opiniones if f.get("calificacion")]
    promedio = round(sum(ratings) / len(ratings), 1) if ratings else None
    return render_template("admin.html", users=users, opiniones=opiniones,
                           propuestas=propuestas, promedio=promedio, multas=multas,
                           multas_pendientes=sum(1 for m in multas if m["estatus"] == "pendiente"),
                           usuarios_multables=[u for u in users if u["rol"] != "admin"],
                           admin_name=session.get("user_name", "Admin"),
                           current_id=session["user_id"])


# --- API: participación ciudadana (usuario autenticado) ---------------------
def _txt(value, maxlen):
    return str(value or "").strip()[:maxlen]


@app.post("/api/feedback")
@login_required
def create_feedback():
    d = request.get_json(silent=True) or {}
    tipo = d.get("tipo")
    row = {
        "user_id": session["user_id"],
        "tipo": tipo,
        "nombre_mostrado": _txt(d.get("nombre"), 60) or "Anónimo",
        "categoria": _txt(d.get("categoria"), 60),
    }
    if tipo == "propuesta":
        row.update(titulo=_txt(d.get("titulo"), 90), zona=_txt(d.get("zona"), 100),
                   comentario=_txt(d.get("comentario"), 600))
        if not row["titulo"] or not row["comentario"] or not row["categoria"]:
            return jsonify(error="Revisa el título, la categoría y la descripción."), 400
    elif tipo == "opinion":
        try:
            cal = int(d.get("calificacion"))
        except (TypeError, ValueError):
            cal = 0
        row.update(calificacion=cal, comentario=_txt(d.get("comentario"), 500))
        if not 1 <= cal <= 5 or not row["comentario"] or not row["categoria"]:
            return jsonify(error="Revisa la calificación, la categoría y el comentario."), 400
    else:
        return jsonify(error="Tipo no válido."), 400
    try:
        supabase.table("citizen_feedback").insert(row).execute()
    except Exception:
        return jsonify(error="No se pudo guardar en Supabase."), 503
    return jsonify(message="Registro guardado."), 201


@app.get("/api/mis-registros")
@login_required
def my_feedback():
    try:
        res = (supabase.table("citizen_feedback").select("*")
               .eq("user_id", session["user_id"])
               .order("fecha", desc=True).limit(12).execute())
        return jsonify(res.data)
    except Exception:
        return jsonify(error="No se pudieron leer los registros."), 503


@app.delete("/api/mis-registros")
@login_required
def delete_my_feedback():
    try:
        supabase.table("citizen_feedback").delete().eq("user_id", session["user_id"]).execute()
        return jsonify(message="Registros eliminados."), 200
    except Exception:
        return jsonify(error="No se pudieron borrar los registros."), 503


# =====================================================================
# CRUD COMPLETO
#  Usuario : feedback (C/R/U/D propios) + su cuenta (R/U/D)
#  Admin   : usuarios (C/R/U/D) + feedback de todos (R/U/D)
# El rol 'admin' NUNCA se asigna desde la web: solo crear_admin.py / SQL Editor.
# =====================================================================
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _body():
    return request.get_json(silent=True) or {}


def _edit_feedback(fid, d, owner_id=None):
    """Actualiza una propuesta u opinión. owner_id limita a los registros del usuario."""
    q = supabase.table("citizen_feedback").select("id,tipo").eq("id", fid)
    if owner_id:
        q = q.eq("user_id", owner_id)
    cur = q.limit(1).execute().data
    if not cur:
        return jsonify(error="Registro no encontrado."), 404
    tipo = cur[0]["tipo"]
    upd = {"comentario": _txt(d.get("comentario"), 600 if tipo == "propuesta" else 500)}
    if not upd["comentario"]:
        return jsonify(error="El comentario no puede estar vacío."), 400
    if tipo == "propuesta":
        upd["titulo"] = _txt(d.get("titulo"), 90)
        if not upd["titulo"]:
            return jsonify(error="El título no puede estar vacío."), 400
    else:
        try:
            upd["calificacion"] = int(d.get("calificacion"))
        except (TypeError, ValueError):
            upd["calificacion"] = 0
        if not 1 <= upd["calificacion"] <= 5:
            return jsonify(error="La calificación debe ser de 1 a 5."), 400
    supabase.table("citizen_feedback").update(upd).eq("id", fid).execute()
    return jsonify(message="Registro actualizado."), 200


# --- USUARIO: editar / eliminar UN registro propio ---------------------------
@app.put("/api/mis-registros/<int:fid>")
@login_required
def update_my_feedback(fid):
    try:
        return _edit_feedback(fid, _body(), owner_id=session["user_id"])
    except Exception:
        return jsonify(error="No se pudo actualizar."), 503


@app.delete("/api/mis-registros/<int:fid>")
@login_required
def delete_my_feedback_one(fid):
    try:
        res = (supabase.table("citizen_feedback").delete()
               .eq("id", fid).eq("user_id", session["user_id"]).execute())
        if not res.data:
            return jsonify(error="Registro no encontrado."), 404
        return jsonify(message="Registro eliminado."), 200
    except Exception:
        return jsonify(error="No se pudo eliminar."), 503


# --- USUARIO: su propia cuenta (leer / actualizar / eliminar) ----------------
@app.get("/api/mi-cuenta")
@login_required
def my_account():
    try:
        res = (supabase.table("users").select("nombre,correo,rol,fecha_registro")
               .eq("id", session["user_id"]).limit(1).execute())
        return jsonify(res.data[0]) if res.data else (jsonify(error="No encontrada."), 404)
    except Exception:
        return jsonify(error="No se pudo leer la cuenta."), 503


@app.put("/api/mi-cuenta")
@login_required
def update_my_account():
    d = _body()
    nombre = _txt(d.get("nombre"), 100)
    if not nombre:
        return jsonify(error="El nombre es obligatorio."), 400
    upd = {"nombre": nombre}
    nueva = d.get("password_nueva") or ""
    try:
        if nueva:
            if len(nueva) < 10:
                return jsonify(error="La contraseña nueva debe tener al menos 10 caracteres."), 400
            cur = (supabase.table("users").select("password_hash")
                   .eq("id", session["user_id"]).limit(1).execute().data)
            if not cur or not check_password_hash(cur[0]["password_hash"], d.get("password_actual") or ""):
                return jsonify(error="La contraseña actual no es correcta."), 403
            upd["password_hash"] = generate_password_hash(nueva)
        supabase.table("users").update(upd).eq("id", session["user_id"]).execute()
        session["user_name"] = nombre
        return jsonify(message="Cuenta actualizada."), 200
    except Exception:
        return jsonify(error="No se pudo actualizar la cuenta."), 503


@app.delete("/api/mi-cuenta")
@login_required
def delete_my_account():
    if session.get("rol") == "admin":
        return jsonify(error="La cuenta de administrador no se elimina desde la web."), 403
    try:
        cur = (supabase.table("users").select("password_hash")
               .eq("id", session["user_id"]).limit(1).execute().data)
        if not cur or not check_password_hash(cur[0]["password_hash"], _body().get("password") or ""):
            return jsonify(error="La contraseña no es correcta."), 403
        supabase.table("users").delete().eq("id", session["user_id"]).execute()  # borra también sus registros (CASCADE)
        session.clear()
        return jsonify(message="Cuenta eliminada."), 200
    except Exception:
        return jsonify(error="No se pudo eliminar la cuenta."), 503


# --- ADMIN: usuarios (crear / editar / eliminar) -----------------------------
def _target_user(uid):
    res = supabase.table("users").select("id,rol").eq("id", uid).limit(1).execute()
    return res.data[0] if res.data else None


@app.post("/api/admin/usuarios")
@admin_required
def admin_create_user():
    d = _body()
    nombre, correo, password = _txt(d.get("nombre"), 100), _txt(d.get("correo"), 254).lower(), d.get("password") or ""
    if not nombre or not EMAIL_RE.match(correo) or len(password) < 10:
        return jsonify(error="Revisa nombre, correo y contraseña (mínimo 10 caracteres)."), 400
    try:
        supabase.table("users").insert({"nombre": nombre, "correo": correo,
                                        "password_hash": generate_password_hash(password),
                                        "rol": "usuario"}).execute()   # rol fijo
        return jsonify(message="Usuario creado."), 201
    except APIError as e:
        if getattr(e, "code", "") == "23505":
            return jsonify(error="Ese correo ya está registrado."), 409
        return jsonify(error="No se pudo crear el usuario."), 503
    except Exception:
        return jsonify(error="No se pudo crear el usuario."), 503


@app.put("/api/admin/usuarios/<uid>")
@admin_required
def admin_update_user(uid):
    d = _body()
    nombre, correo = _txt(d.get("nombre"), 100), _txt(d.get("correo"), 254).lower()
    if not nombre or not EMAIL_RE.match(correo):
        return jsonify(error="Revisa el nombre y el correo."), 400
    upd = {"nombre": nombre, "correo": correo}              # el rol NO se puede cambiar aquí
    if d.get("password"):
        if len(d["password"]) < 10:
            return jsonify(error="La contraseña debe tener al menos 10 caracteres."), 400
        upd["password_hash"] = generate_password_hash(d["password"])
    try:
        t = _target_user(uid)
        if not t:
            return jsonify(error="Usuario no encontrado."), 404
        if t["rol"] == "admin" and uid != session["user_id"]:
            return jsonify(error="No puedes editar a otro administrador."), 403
        supabase.table("users").update(upd).eq("id", uid).execute()
        if uid == session["user_id"]:
            session["user_name"] = nombre
        return jsonify(message="Usuario actualizado."), 200
    except APIError as e:
        if getattr(e, "code", "") == "23505":
            return jsonify(error="Ese correo ya está registrado."), 409
        return jsonify(error="No se pudo actualizar."), 503
    except Exception:
        return jsonify(error="No se pudo actualizar."), 503


@app.delete("/api/admin/usuarios/<uid>")
@admin_required
def admin_delete_user(uid):
    if uid == session["user_id"]:
        return jsonify(error="No puedes eliminar tu propia cuenta de administrador."), 403
    try:
        t = _target_user(uid)
        if not t:
            return jsonify(error="Usuario no encontrado."), 404
        if t["rol"] == "admin":
            return jsonify(error="Las cuentas de administrador no se eliminan desde la web."), 403
        supabase.table("users").delete().eq("id", uid).execute()   # CASCADE borra sus registros
        return jsonify(message="Usuario eliminado."), 200
    except Exception:
        return jsonify(error="No se pudo eliminar."), 503


# --- ADMIN: moderar registros de cualquier usuario (editar / eliminar) -------
@app.put("/api/admin/feedback/<int:fid>")
@admin_required
def admin_update_feedback(fid):
    try:
        return _edit_feedback(fid, _body())
    except Exception:
        return jsonify(error="No se pudo actualizar."), 503


@app.delete("/api/admin/feedback/<int:fid>")
@admin_required
def admin_delete_feedback(fid):
    try:
        res = supabase.table("citizen_feedback").delete().eq("id", fid).execute()
        if not res.data:
            return jsonify(error="Registro no encontrado."), 404
        return jsonify(message="Registro eliminado."), 200
    except Exception:
        return jsonify(error="No se pudo eliminar."), 503


# =====================================================================
# MULTAS
#  Admin   : crea, lee, actualiza y elimina multas (CRUD completo).
#  Usuario : solo ve las suyas y puede marcarlas como pagadas.
# =====================================================================
FINE_TYPES = {"leve", "media", "grave", "administrativa", "sancion_economica"}
PLATE_RE = re.compile(r"^[A-Z0-9-]{3,12}$")


def _now():
    return datetime.now(timezone.utc).isoformat()


def _fine_from_body(d):
    """Valida y normaliza los datos de una multa. Devuelve (datos, mensaje_de_error)."""
    try:
        fecha = date.fromisoformat(str(d.get("fecha", ""))[:10])
    except ValueError:
        return None, "La fecha no es válida."
    if fecha > date.today() + timedelta(days=1):
        return None, "La fecha de la multa no puede ser futura."
    matricula = _txt(d.get("matricula"), 12).upper().replace(" ", "")
    if not PLATE_RE.match(matricula):
        return None, "Escribe una matrícula válida (letras, números y guiones)."
    if d.get("tipo") not in FINE_TYPES:
        return None, "Elige un tipo de multa válido."
    infraccion = _txt(d.get("infraccion"), 300)
    if not infraccion:
        return None, "Describe la infracción."
    try:
        monto = round(float(d.get("monto") or 0), 2)
    except (TypeError, ValueError):
        return None, "El monto no es válido."
    if not 0 <= monto <= 1000000:
        return None, "El monto debe estar entre 0 y 1,000,000."
    estatus = d.get("estatus") or "pendiente"
    if estatus not in ("pendiente", "pagada"):
        return None, "El estatus debe ser pendiente o pagada."
    return {"fecha": fecha.isoformat(), "matricula": matricula, "tipo": d["tipo"],
            "infraccion": infraccion, "monto": monto, "corralon": bool(d.get("corralon")),
            "estatus": estatus}, None


@app.post("/api/admin/multas")
@admin_required
def admin_create_fine():
    d = _body()
    data, err = _fine_from_body(d)
    if err:
        return jsonify(error=err), 400
    uid = _txt(d.get("user_id"), 64)
    try:
        t = _target_user(uid)
        if not t or t["rol"] == "admin":
            return jsonify(error="Elige un usuario válido para asignar la multa."), 400
        row = dict(data, user_id=uid)
        if data["estatus"] == "pagada":
            row.update(fecha_pago=_now(), pagada_por="admin")
        supabase.table("fines").insert(row).execute()
        return jsonify(message="Multa creada."), 201
    except Exception:
        return jsonify(error="No se pudo guardar la multa."), 503


@app.put("/api/admin/multas/<int:fid>")
@admin_required
def admin_update_fine(fid):
    d = _body()
    data, err = _fine_from_body(d)
    if err:
        return jsonify(error=err), 400
    try:
        cur = supabase.table("fines").select("id,estatus").eq("id", fid).limit(1).execute().data
        if not cur:
            return jsonify(error="Multa no encontrada."), 404
        upd = dict(data)
        uid = _txt(d.get("user_id"), 64)
        if uid:
            t = _target_user(uid)
            if not t or t["rol"] == "admin":
                return jsonify(error="Elige un usuario válido para asignar la multa."), 400
            upd["user_id"] = uid
        if data["estatus"] == "pagada" and cur[0]["estatus"] != "pagada":
            upd.update(fecha_pago=_now(), pagada_por="admin")
        elif data["estatus"] == "pendiente":
            upd.update(fecha_pago=None, pagada_por=None)
        supabase.table("fines").update(upd).eq("id", fid).execute()
        return jsonify(message="Multa actualizada."), 200
    except Exception:
        return jsonify(error="No se pudo actualizar la multa."), 503


@app.delete("/api/admin/multas/<int:fid>")
@admin_required
def admin_delete_fine(fid):
    try:
        res = supabase.table("fines").delete().eq("id", fid).execute()
        if not res.data:
            return jsonify(error="Multa no encontrada."), 404
        return jsonify(message="Multa eliminada."), 200
    except Exception:
        return jsonify(error="No se pudo eliminar la multa."), 503


@app.get("/api/mis-multas")
@login_required
def my_fines():
    try:
        res = (supabase.table("fines")
               .select("id,fecha,matricula,tipo,infraccion,monto,corralon,estatus,fecha_pago,pagada_por")
               .eq("user_id", session["user_id"]).order("fecha", desc=True).limit(200).execute())
        return jsonify(res.data)
    except Exception:
        return jsonify(error="No se pudieron leer tus multas."), 503


@app.post("/api/mis-multas/<int:fid>/pagar")
@login_required
def pay_my_fine(fid):
    """El usuario solo puede cambiar el estatus de SUS multas pendientes a «pagada»."""
    try:
        res = (supabase.table("fines")
               .update({"estatus": "pagada", "fecha_pago": _now(), "pagada_por": "usuario"})
               .eq("id", fid).eq("user_id", session["user_id"]).eq("estatus", "pendiente").execute())
        if not res.data:
            return jsonify(error="La multa no existe o ya estaba pagada."), 404
        return jsonify(message="Multa marcada como pagada."), 200
    except Exception:
        return jsonify(error="No se pudo actualizar la multa."), 503


# --- API: estadísticas de Villa Victoria (lectura dinámica) -----------------
@app.get("/api/estadisticas")
@login_required
def road_stats():
    try:
        res = (supabase.table("road_stats")
               .select("anio,tipo,categoria,cantidad,fuente")
               .order("anio").limit(5000).execute())
        return jsonify(res.data)
    except Exception:
        return jsonify(error="No se pudieron leer las estadísticas."), 503


if __name__ == "__main__":
    app.run(debug=True)   # En producción: usa gunicorn + HTTPS y debug=False
