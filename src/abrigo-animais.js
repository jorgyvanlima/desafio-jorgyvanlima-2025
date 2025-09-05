// src/abrigo-animais.js

const ANIMAIS = {
  'Rex':  { especie: 'cão',   favoritos: ['RATO', 'BOLA'] },
  'Mimi': { especie: 'gato',  favoritos: ['BOLA', 'LASER'] },
  'Fofo': { especie: 'gato',  favoritos: ['BOLA', 'RATO', 'LASER'] },
  'Zero': { especie: 'gato',  favoritos: ['RATO', 'BOLA'] },
  'Bola': { especie: 'cão',   favoritos: ['CAIXA', 'NOVELO'] },
  'Bebe': { especie: 'cão',   favoritos: ['LASER', 'RATO', 'BOLA'] },
  'Loco': { especie: 'jabuti',favoritos: ['SKATE', 'RATO'], especial: 'loco' }
};

const BRINQUEDOS_VALIDOS = new Set(
  Object.values(ANIMAIS).flatMap(a => a.favoritos)
);

/** Utilidades **/
function toTokens(str) {
  if (str == null) return [];
  return String(str)
    .split(',')
    .map(s => s.trim().toUpperCase())
    .filter(s => s.length > 0);
}

function hasDuplicates(arr) {
  return new Set(arr).size !== arr.length;
}

function isSubsequence(needSeq, haveSeq) {
  // Verifica se 'needSeq' aparece na ordem dentro de 'haveSeq' (pode intercalar outros)
  let i = 0;
  for (const item of haveSeq) {
    if (item === needSeq[i]) i++;
    if (i === needSeq.length) return true;
  }
  return needSeq.length === 0;
}

function hasAll(haveSeq, requiredSet) {
  const have = new Set(haveSeq);
  return requiredSet.every(r => have.has(r));
}

function validarAnimais(listaAnimais) {
  if (hasDuplicates(listaAnimais)) return false;
  return listaAnimais.every(a => Object.prototype.hasOwnProperty.call(ANIMAIS, a));
}

function validarBrinquedos(listaBrinquedos) {
  if (hasDuplicates(listaBrinquedos)) return false;
  return listaBrinquedos.every(b => BRINQUEDOS_VALIDOS.has(b));
}

export class AbrigoAnimais {
  /**
   * @param {string} brinquedosPessoa1 - ex: 'RATO,BOLA'
   * @param {string} brinquedosPessoa2 - ex: 'RATO,NOVELO'
   * @param {string} ordemAnimais - ex: 'Rex,Fofo'
   * @returns {{lista: string[]} | {erro: string}}
   */
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Parse
    const p1 = toTokens(brinquedosPessoa1);
    const p2 = toTokens(brinquedosPessoa2);
    const ordem = toTokens(ordemAnimais);

    // Validações em conformidade com o enunciado
    // 1) Animais inválidos ou duplicados
    if (!validarAnimais(ordem)) {
      return { erro: 'Animal inválido' };
    }

    // 2) Brinquedos inválidos ou duplicados
    if (!validarBrinquedos(p1) || !validarBrinquedos(p2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // Estado de adoção
    const pessoa = {
      1: { count: 0, catToySet: new Set() }, // catToySet: união dos favoritos dos gatos já adotados
      2: { count: 0, catToySet: new Set() },
    };

    // Resultado provisório
    const atribuicoes = new Map(); // animal -> 'pessoa 1' | 'pessoa 2' | 'abrigo' | 'pendente-loco'
    const pendenciasLoco = []; // [{animal: 'Loco', candidatos: [1,2]}]

    // Função: verifica se pessoa PODE adotar esse animal respeitando restrições
    const podeAdotarComRestricoes = (personId, animalInfo) => {
      // limite de 3 animais
      if (pessoa[personId].count >= 3) return false;

      // regra dos gatos: "Gatos não dividem seus brinquedos"
      // Interpretação: uma mesma pessoa não pode adotar dois gatos que compartilhem qualquer brinquedo favorito.
      // Logo, ao tentar adotar um novo gato, se houver interseção entre os brinquedos favoritos desste gato
      // e o set de brinquedos de gatos já adotados por essa pessoa, NÃO pode.
      if (animalInfo.especie === 'gato') {
        const favs = new Set(animalInfo.favoritos);
        for (const toy of favs) {
          if (pessoa[personId].catToySet.has(toy)) return false;
        }
      }
      return true;
    };

    // Aplica adoção efetiva: atualiza contadores/sets
    const efetivarAdocao = (personId, animalNome, animalInfo) => {
      atribuicoes.set(animalNome, `pessoa ${personId}`);
      pessoa[personId].count += 1;
      if (animalInfo.especie === 'gato') {
        for (const toy of animalInfo.favoritos) {
          pessoa[personId].catToySet.add(toy);
        }
      }
    };

    // Processamento na ordem solicitada
    for (const animalNome of ordem) {
      const animal = ANIMAIS[animalNome];
      const favs = animal.favoritos;

      // Para cada animal, determinar elegibilidade de cada pessoa
      // Regra comum: subsequência (pode intercalar outros brinquedos)
      const p1Sub = isSubsequence(favs, p1);
      const p2Sub = isSubsequence(favs, p2);

      if (animal.especial === 'loco') {
        // Loco: não liga para a ORDEM dos brinquedos SE tiver outro animal como companhia.
        // - Se alguém satisfaz a regra comum (subsequência), trata normal.
        // - Caso contrário, verificar "tem todos (qualquer ordem)".
        const p1All = hasAll(p1, favs);
        const p2All = hasAll(p2, favs);

        const p1PodeComum = p1Sub && podeAdotarComRestricoes(1, animal);
        const p2PodeComum = p2Sub && podeAdotarComRestricoes(2, animal);

        if (p1PodeComum && p2PodeComum) {
          atribuicoes.set(animalNome, 'abrigo');
          continue;
        }
        if (p1PodeComum && !p2PodeComum) {
          efetivarAdocao(1, animalNome, animal);
          continue;
        }
        if (p2PodeComum && !p1PodeComum) {
          efetivarAdocao(2, animalNome, animal);
          continue;
        }

        // Ninguém passou na regra comum: tentar a regra "relaxada" (qualquer ordem) COM companhia
        const p1RelaxAgora = p1All && pessoa[1].count > 0 && podeAdotarComRestricoes(1, animal);
        const p2RelaxAgora = p2All && pessoa[2].count > 0 && podeAdotarComRestricoes(2, animal);

        if (p1RelaxAgora && p2RelaxAgora) {
          atribuicoes.set(animalNome, 'abrigo');
          continue;
        }
        if (p1RelaxAgora && !p2RelaxAgora) {
          efetivarAdocao(1, animalNome, animal);
          continue;
        }
        if (p2RelaxAgora && !p1RelaxAgora) {
          efetivarAdocao(2, animalNome, animal);
          continue;
        }

        // Ainda não dá: se alguém tem todos, mas ainda não tem "companhia", deixa pendente
        const candidatos = [];
        if (p1All && podeAdotarComRestricoes(1, animal)) candidatos.push(1);
        if (p2All && podeAdotarComRestricoes(2, animal)) candidatos.push(2);

        if (candidatos.length === 0) {
          atribuicoes.set(animalNome, 'abrigo');
        } else {
          atribuicoes.set(animalNome, 'pendente-loco');
          pendenciasLoco.push({ animal: animalNome, candidatos });
        }
        continue;
      }

      // Animais "comuns" (não Loco)
      const p1Pode = p1Sub && podeAdotarComRestricoes(1, animal);
      const p2Pode = p2Sub && podeAdotarComRestricoes(2, animal);

      if (p1Pode && p2Pode) {
        atribuicoes.set(animalNome, 'abrigo');
      } else if (p1Pode) {
        efetivarAdocao(1, animalNome, animal);
      } else if (p2Pode) {
        efetivarAdocao(2, animalNome, animal);
      } else {
        atribuicoes.set(animalNome, 'abrigo');
      }
    }

    // Resolver pendências do Loco (se houver)
    for (const pend of pendenciasLoco) {
      const animalNome = pend.animal;
      // Se por algum motivo já foi atribuído, pula
      if (atribuicoes.get(animalNome) !== 'pendente-loco') continue;

      const animal = ANIMAIS[animalNome];

      const candidatosComCompanhia = pend.candidatos.filter(pid => pessoa[pid].count > 0);
      if (candidatosComCompanhia.length >= 2) {
        atribuicoes.set(animalNome, 'abrigo');
      } else if (candidatosComCompanhia.length === 1) {
        const pid = candidatosComCompanhia[0];
        // checar novamente limite (pode ter mudado)
        if (pessoa[pid].count >= 3) {
          atribuicoes.set(animalNome, 'abrigo');
        } else {
          efetivarAdocao(pid, animalNome, animal);
        }
      } else {
        atribuicoes.set(animalNome, 'abrigo'); // ninguém tem companhia -> vai pro abrigo
      }
    }

    // Montar lista final apenas com os animais da ordem recebida, em ordem alfabética
    const lista = ordem
      .slice()
      .sort((a, b) => a.localeCompare(b))
      .map(nome => {
        const destino = atribuicoes.get(nome);
        if (destino === 'pessoa 1' || destino === 'pessoa 2') {
          return `${nome} - ${destino}`;
        }
        // default abrigo
        return `${nome} - abrigo`;
      });

    return { lista };
  }
}

// Exigido pelo enunciado
export { AbrigoAnimais as AbrigoAnimais };
