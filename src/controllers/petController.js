const db = require('../config/database');

exports.listar = async (req, res) => {
    const sql = `
        SELECT pets.*, tutores.nome AS tutor_nome 
        FROM pets 
        JOIN tutores ON pets.tutor_id = tutores.id
        ORDER BY pets.id DESC
    `;
    try {
        const [rows] = await db.query(sql);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

exports.criar = async (req, res) => {
    const { nome, especie, raca, tutor_id } = req.body;
    try {
        const [result] = await db.query('INSERT INTO pets (nome, especie, raca, tutor_id) VALUES (?, ?, ?, ?)', [nome, especie, raca, tutor_id]);
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};