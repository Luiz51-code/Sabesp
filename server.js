const express = require('express');
const cors = require('cors');
const apiRoutes = require ('./src/routes/apiRoutes');
require('./src/config/database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/clinica', (req, res) =>{
    res.json({
        status:'online',
        mensagem: 'Clinica rodando com exito'
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
});