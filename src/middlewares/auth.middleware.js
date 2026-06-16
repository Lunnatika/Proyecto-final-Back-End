import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    //agarramos el token del header de autorización (donde el cliente lo suele mandar)
    const authHeader = req.headers['authorization'];

    // El token suele venir como "Bearer eyJhbGci...", así que separamos el texto
    const token = authHeader && authHeader.split(' ')[1];

    // Si el usuario no mandó ningún token, lo rebotamos con un 401 (No autorizado)
    if (!token) {
        return res.status(401).json({ message: "Acceso denegado. No se proporcionó un token." });
    }

    try {
        // Verificamos que el token sea real usando la clave secreta del .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secreto_super_seguro');
        
        // Guardamos los datos del usuario dentro del pedido por si el controlador los necesita
        req.user = decoded;
        
        // Si el token es válido, dejamos pasar al siguiente middleware o controlador
        next();
    } catch (error) {
        // Si el token expiró o está alterado, devolvemos 403 (Prohibido)
        return res.status(403).json({ message: "Token inválido o expirado." });
    }
};