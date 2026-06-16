
# 🚀 TechLab - Proyecto Final Backend

¡Bienvenido al sistema de administración de catálogo para la tienda oficial! Esta es una API Rest desarrollada en Node.js que permite la gestión completa de productos (CRUD) y cuenta con una capa de seguridad basada en autenticación mediante Tokens JWT, almacenando la información en una base de datos Firestore de Firebase.

---

## 🛠️ Tecnologías Utilizadas

- **Node.js** (Entrada en `src/index.js` y uso de ESModules)
- **Express** (Framework para el servidor HTTP)
- **Firebase Firestore** (Base de datos NoSQL en la nube)
- **jsonwebtoken (JWT)** (Generación y validación de tokens de seguridad)
- **body-parser** (Middleware para procesamiento de bodies JSON)
- **CORS** (Habilitación de peticiones de origen cruzado)
- **dotenv** (Gestión segura de variables de entorno)

---

## 📋 Requerimientos del Entorno (.env)

Para que el proyecto funcione correctamente, se debe crear un archivo `.env` en la raíz del directorio con las siguientes variables configuradas:

```env
PORT=3000

# Configuración de Firebase
FIREBASE_API_KEY=tu_firebase_api_key
FIREBASE_AUTH_DOMAIN=tu_firebase_auth_domain
FIREBASE_PROJECT_ID=tu_firebase_project_id
FIREBASE_STORAGE_BUCKET=tu_firebase_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=tu_firebase_messaging_sender_id
FIREBASE_APP_ID=tu_firebase_app_id

# Seguridad
JWT_SECRET=TuFraseSecretaSeguraAqui

```

---

## 🚀 Instrucciones de Instalación y Arranque

Instalar dependencias:

```bash
npm install

```

Ejecutar en modo producción / desarrollo:

```bash
npm run start

```

El servidor iniciará por defecto en `http://localhost:3000`.

---

## 🛣️ Endpoints de la API

### 🔑 Autenticación

* **POST `/auth/login**`: Recibe `username` y `password` en el body. Si las credenciales son válidas (`admin` / `admin123`), devuelve un Bearer Token.

### 📦 Productos (Endpoints de Catálogo)

* **GET `/api/products` (Público)**: Devuelve todos los productos de la base de datos.
* **GET `/api/products/:id` (Público)**: Devuelve los detalles del producto con el ID indicado.
* **POST `/api/products/create` (Protegido)**: Registra un nuevo producto. Requiere información en el body.
* **PUT `/api/products/:id` (Protegido)**: Actualiza el precio y stock de un producto existente.
* **DELETE `/api/products/:id` (Protegido)**: Elimina permanentemente un producto por su ID.

🔒 *Nota: Para los endpoints Protegidos, es obligatorio enviar el token JWT en las cabeceras de la petición mediante el formato `Authorization: Bearer <TOKEN_JWT>`.*

---

## 🛡️ Códigos de Respuesta Operacionales

La API maneja de forma global los siguientes estados estándar:

* **200 OK / 201 Created**: Peticiones exitosas.
* **400 Bad Request**: Parámetros de petición incorrectos o incompletos.
* **401 Unauthorized**: Falta de token de autenticación.
* **403 Forbidden**: Token inválido o expirado.
* **404 Not Found**: Ruta desconocida o documento inexistente.
* **500 Internal Server Error**: Fallas de conexión con servicios externos (Firebase).




