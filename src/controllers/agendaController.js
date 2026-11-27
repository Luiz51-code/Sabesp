const db = require('../config/database');
const { descriptografar } = require('../utils/CryptoHelper');

const listar = async (req, res) => {
    const sql = `
        SELECT 
            a.id, a.data_hora, a.motivo,
            p.nome AS pet_nome, p.especie AS pet_especie, p.raca AS pet_raca,
            t.nome AS tutor_nome, t.cpf AS tutor_cpf, t.telefone AS tutor_telefone
        FROM agendamentos a
        JOIN pets p ON a.pet_id = p.id
        JOIN tutores t ON p.tutor_id = t.id
        ORDER BY a.data_hora ASC
    `;
    try {
        const [rows] = await db.query(sql);
        const lista = rows.map(item => {
            try {
                return { ...item, tutor_cpf: descriptografar(item.tutor_cpf) };
            } catch {
                return item;
            }
        });
        res.json(lista);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

const criar = async (req, res) => {
    const { data_hora, motivo, pet_id } = req.body;
    try {
        const [result] = await db.query('INSERT INTO agendamentos (data_hora, motivo, pet_id) VALUES (?, ?, ?)', [data_hora, motivo, pet_id]);
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

const atualizarData = async (req, res) => {
    const { data_hora } = req.body;
    try {
        await db.query('UPDATE agendamentos SET data_hora = ? WHERE id = ?', [data_hora, req.params.id]);
        res.json({ mensagem: 'Data atualizada com sucesso!' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

module.exports = { listar, criar, atualizarData };