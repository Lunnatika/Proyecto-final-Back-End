import jwt from 'jsonwebtoken';// recordar colocar una clave secreta en .env para la generación de tokens

export const login = (req, res) => {
    const { username, password } = req.body;

    
    if (username === 'admin' && password === 'admin123') {// ejemplo para el uso. Em un caso real, deberías verificar las credenciales contra una base de datos
        // Generar un token JWT, que incluye el nombre de usuario y una fecha de expiración
        const token = jwt.sign({ username }, process.env.JWT_SECRET || 'secreto_super_seguro', { expiresIn: '1h' });// el token se firma con una clave secreta y se establece para expirar en 1 hora
        
        return res.json({
            message: 'Autenticación exitosa',
            token
        });
    }

    return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
};