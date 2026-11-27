const jwt = require('jsonwebtoken');
const JWT_SECRET = 'vetcare_secret_key_2026';

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ erro: 'Sessão expirada ou inválida.' });
        }
        req.usuario = decoded;
        next();
    });
}

module.exports = { authMiddleware, JWT_SECRET };