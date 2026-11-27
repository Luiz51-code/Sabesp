const crypto = require('crypto');

const ALGORITMO = 'aes-256-cbc';
const CHAVE_SECRETA = crypto.scryptSync('chave-clinica-vet-lgpd-2026', 'sal-seguro', 32);

function criptografar(texto) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITMO, CHAVE_SECRETA, iv);
    let criptografado = cipher.update(texto, 'utf8', 'hex');
    criptografado += cipher.final('hex');
    return `${iv.toString('hex')}:${criptografado}`;
}

function descriptografar(textoCripto) {
    const [ivHex, criptografado] = textoCripto.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITMO, CHAVE_SECRETA, iv);
    let decifrado = decipher.update(criptografado, 'hex', 'utf8');
    decifrado += decipher.final('utf8');
    return decifrado;
}

module.exports = { criptografar, descriptografar };