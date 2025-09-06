# 🐾 Desafio Abrigo de Animais — Solução por **Jorgyvan Lima**

Este projeto é a solução para o desafio **Abrigo de Animais**, desenvolvido em **JavaScript (Node.js)** com testes automatizados usando **Jest**.  
O objetivo é aplicar lógica de programação para atender regras específicas de adoção, garantindo qualidade com testes unitários.

---

## 📌 Sobre o Desafio

Você foi contratado para ajudar na organização de um abrigo de animais.  
Sua missão é encontrar pessoas aptas a levar os animais para casa, respeitando regras específicas de adoção.

### 🧠 Regras implementadas

- ✅ O animal vai para a pessoa que mostrar todos seus brinquedos favoritos na ordem desejada.
- ✅ Uma pessoa pode intercalar brinquedos que o animal queira ou não, desde que estejam na ordem desejada.
- ✅ Gatos não dividem seus brinquedos (mesma pessoa não pode adotar dois gatos com brinquedos favoritos em comum).
- ✅ Se ambas as pessoas tiverem condições de adoção, ninguém fica com o animal (vai para o abrigo).
- ✅ Uma pessoa não pode levar mais de três animais para casa.
- ✅ Loco (jabuti) não se importa com a ordem dos brinquedos desde que tenha outro animal como companhia.

---

## ✅ Como o projeto foi desenvolvido

- **Base inicial:** estrutura fornecida pelo desafio.
- **Melhorias aplicadas:**
  - Implementação completa das regras com lógica robusta.
  - Validação de entradas (animais e brinquedos).
  - Tratamento de nomes de animais com case-insensitive.
  - Separação clara entre lógica e testes.
  - Testes automatizados com Jest (10 casos cobrindo todos os cenários).
- **Personalização:**
  - Nome do projeto, autor, LinkedIn no `package.json` e README.
  - Estrutura limpa e organizada.

---

## 🗂 Estrutura do Projeto

```
desafio-jorgyvanlima-2025/
├─ package.json
├─ jest.config.cjs
├─ README.md
├─ .gitignore
├─ src/
│  ├─ abrigo-animais.js   # Classe principal
│  └─ index.js            # Runner opcional
└─ __tests__/
   └─ abrigo-animais.test.js  # Testes automatizados
```

### 🔍 Por que separar `src` e `__tests__`?
- **`src/`**: contém apenas código de produção (lógica principal).
- **`__tests__/`**: segue convenção do Jest para testes unitários, mantendo organização e evitando misturar código de negócio com testes.

---

## 🚀 Como baixar e rodar o projeto

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/jorgyvanlima/desafio-jorgyvanlima-2025.git
cd desafio-jorgyvanlima-2025
```

### 2️⃣ Instalar dependências
```bash
npm install
```

### 3️⃣ Rodar os testes
```bash
npm test
```

### 4️⃣ Executar exemplo manual
```bash
npm start
```

---

## 🔍 Tecnologias e Configuração

- **Node.js**: v16.20.2 (compatível com Jest 29)
- **Jest**: para testes unitários
- **ESM (ECMAScript Modules)**: habilitado via `"type": "module"` no `package.json`
- **Export exigido pelo desafio**:
```js
export { AbrigoAnimais as AbrigoAnimais };
```

---

## ✅ Regras Implementadas

- ✅ Animal só é adotado se a pessoa tiver os brinquedos favoritos na ordem correta (subsequência).
- ✅ Empate → animal vai para o abrigo.
- ✅ Cada pessoa pode adotar no máximo 3 animais.
- ✅ Gatos não compartilham brinquedos (mesma pessoa não adota dois gatos com favoritos em comum).
- ✅ Loco (jabuti):
  - Se alguém satisfaz a ordem → adota normalmente.
  - Caso contrário, ignora ordem se a pessoa já tiver companhia e possuir todos os brinquedos.
  - Empate → abrigo.

---

## 🔗 Links úteis

- **Repositório**: GitHub - desafio-jorgyvanlima-2025
- **LinkedIn**: Jorgyvan Lima

---

## 👤 Autor

**Jorgyvan Lima**  
💼 LinkedIn: https://www.linkedin.com/in/jorgyvan-lima/  
