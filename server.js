const express = require('express');
const cors = require('cors');
require('./src/config/database');
const apiRoutes = require('./src/routes/apiRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Registra todas as rotas com o prefixo /api
app.use('/api', apiRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor VetCare rodando em http://localhost:${PORT}`);
});