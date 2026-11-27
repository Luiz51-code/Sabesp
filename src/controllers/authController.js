const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { JWT_SECRET } = require('../middlewares/authMiddleware');

exports.login = async (req, res) => {
    const { email, senha } = req.body;
    if (!email || !senha) {
        return res.status(400).json({ erro: 'Preencha e-mail e senha.' });
    }

    try {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        const user = rows[0];

        if (!user || !bcrypt.compareSync(senha, user.senha)) {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
        }

        const token = jwt.sign({ id: user.id, nome: user.nome }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, nome: user.nome });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};