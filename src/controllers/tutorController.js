const db = require('../config/database');
const { criptografar, descriptografar } = require('../utils/CryptoHelper');

exports.listar = async (req, res) => {
    const busca = req.query.busca || '';
    try {
        const [rows] = await db.query('SELECT * FROM tutores WHERE nome LIKE ? ORDER BY id DESC', [`%${busca}%`]);
        const dados = rows.map(t => {
            try {
                return { ...t, cpf: descriptografar(t.cpf) };
            } catch {
                return t;
            }
        });
        res.json(dados);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

exports.criar = async (req, res) => {
    const { nome, cpf, telefone } = req.body;
    const cpfCripto = criptografar(cpf);
    try {
        const [result] = await db.query('INSERT INTO tutores (nome, cpf, telefone) VALUES (?, ?, ?)', [nome, cpfCripto, telefone]);
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

exports.atualizar = async (req, res) => {
    const { nome, cpf, telefone } = req.body;
    const cpfCripto = criptografar(cpf);
    try {
        await db.query('UPDATE tutores SET nome = ?, cpf = ?, telefone = ? WHERE id = ?', [nome, cpfCripto, telefone, req.params.id]);
        res.json({ mensagem: 'Tutor atualizado com sucesso!' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};