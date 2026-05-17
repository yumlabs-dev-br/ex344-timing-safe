const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.json());

// Tokens de reset de senha armazenados (simulado)
const tokensReset = new Map();

// Gera token de reset
app.post('/forgot-password', (req, res) => {
  const token = crypto.randomBytes(32).toString('hex');
  tokensReset.set(req.body.email, { token, expiry: Date.now() + 3600000 });
  res.json({ mensagem: 'Token gerado (em prod seria enviado por email)', token });
});

// BUG: comparação com === é vulnerável a timing attack
app.post('/reset-password', (req, res) => {
  const { email, token, novaSenha } = req.body;
  const registro = tokensReset.get(email);
  
  if (!registro) return res.status(400).json({ erro: 'Token inválido' });
  if (registro.expiry < Date.now()) return res.status(400).json({ erro: 'Token expirado' });
  
  // BUG: === retorna false mais cedo em strings diferentes → timing attack
  if (registro.token !== token) {
    return res.status(400).json({ erro: 'Token inválido' });
  }
  
  tokensReset.delete(email);
  res.json({ ok: true, mensagem: 'Senha alterada' });
});

app.listen(3000);
