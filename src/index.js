// src/index.js
import { AbrigoAnimais } from './abrigo-animais.js';

const abrigo = new AbrigoAnimais();

// Exemplo do enunciado
const res = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
console.log(JSON.stringify(res, null, 2));
