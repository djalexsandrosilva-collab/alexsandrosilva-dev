const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (HTML, CSS, JS, app-ads.txt)
app.use(express.static(path.join(__dirname, 'public')));

// Rota para servir index.html na raiz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
});

// Rota para enviar emails (simulado)
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    
    // Aqui você pode integrar com um serviço de email como SendGrid, Nodemailer, etc.
    console.log('Nova mensagem de contato:');
    console.log(`Nome: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Mensagem: ${message}`);
    
    res.json({ success: true, message: 'Mensagem recebida com sucesso!' });
});

// Servir index.html para rotas não encontradas (SPA)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`[dev-site] Servidor rodando em http://localhost:${PORT}`);
    console.log(`[dev-site] app-ads.txt disponível em http://localhost:${PORT}/app-ads.txt`);
});
