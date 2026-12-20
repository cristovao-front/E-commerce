/**
 * CONFIGURAÇÃO DE ACESSO DO ADMINISTRADOR
 * Guarda apenas o sal aleatório e o hash SHA-256 da senha (nunca a senha em texto simples).
 * Para alterar a senha, entre em editar.html > "Segurança do Admin" > "Descarregar admin-acesso.js"
 * e substitua este ficheiro na pasta daniela_garcia_site/.
 */
window.ADMIN_AUTH = {
  sal: "a4e5fb5ca147aa840c4cfa9c69f96801",
  hash: "bcc43508be6e7dcfcc4de8650cf854d85f176155692c4806ac76ba63dcbe9237"
};
