const express = require('express');
const Router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');

const authController = require('../controllers/authController');
const tutorController = require('../controllers/tutorController');
const petController = require('../controllers/petController');
const agendaController = require('../controllers/agendaController');

Router.post('/login', authController.login);

Router.get('/tutores', authMiddleware, tutorController.listar);
Router.post('/tutores', authMiddleware, tutorController.criar);
Router.put('/tutores/:id', authMiddleware, tutorController.atualizar); // <-- Corrigido para .put

Router.get('/pets', authMiddleware, petController.listar);
Router.post('/pets', authMiddleware, petController.criar);

Router.get('/agendamentos', authMiddleware, agendaController.listar);
Router.post('/agendamentos', authMiddleware, agendaController.criar);
Router.put('/agendamentos/:id', authMiddleware, agendaController.atualizarData); // <-- Corrigido para authMiddleware

module.exports = Router;