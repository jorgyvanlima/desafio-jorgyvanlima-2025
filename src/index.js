import express from 'express';
import { AbrigoAnimais } from './abrigo-animais.js';

const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const abrigo = new AbrigoAnimais();

// Página inicial
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Endpoint para processar os dados
app.post('/adotar', (req, res) => {
  const { brinquedosPessoa1, brinquedosPessoa2, ordemAnimais } = req.body;
  const resultado = abrigo.encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
  res.json(resultado);
});

app.listen(port, () => {
  console.log(`Servidor rodando na http://localhost:${port}`);
});
