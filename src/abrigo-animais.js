/**
 * Desafio Abrigo de Animais — Solução por Jorgyvan Lima
 * Observação: manter o export final para compatibilidade com os testes.
 */

// ----------------- DADOS -----------------
const ANIMAIS = {
  'Rex':  { especie: 'cão',   favoritos: ['RATO', 'BOLA'] },
  'Mimi': { especie: 'gato',  favoritos: ['BOLA', 'LASER'] },
  'Fofo': { especie: 'gato',  favoritos: ['BOLA', 'RATO', 'LASER'] },
  'Zero': { especie: 'gato',  favoritos: ['RATO', 'BOLA'] },
  'Bola': { especie: 'cão',   favoritos: ['CAIXA', 'NOVELO'] },
  'Bebe': { especie: 'cão',   favoritos: ['LASER', 'RATO', 'BOLA'] },
  'Loco': { especie: 'jabuti',favoritos: ['SKATE', 'RATO'], especial: 'loco' }
};

// Brinquedos válidos (uppercase)
const BRINQUEDOS_VALIDOS = new Set(
  Object.values(ANIMAIS).flatMap(a => a.favoritos).map(x => x.toUpperCase())
);

// Mapa para resolver nomes de animais de forma case-insensitive -> nome canônico
const ANIMAL_NAME_BY_UPPER = Object.fromEntries(
  Object.keys(ANIMAIS).map(k => [k.toUpperCase(), k])
);

// ----------------- UTILS -----------------
/** Brinquedos: split/trim/UPPERCASE */
function toToyTokens(str) {
  if (str == null) return [];
  return String(str)
    .split(',')
    .map(s => s.trim().toUpperCase())
    .filter(s => s.length > 0);
}

/** Animais (raw): split/trim sem forçar uppercase */
function toAnimalTokensRaw(str) {
  if (str == null) return [];
  return String(str)
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

function hasDuplicates(arr) {
  return new Set(arr).size !== arr.length;
}

/** Subsequência: favoritos (needSeq) aparecem na ordem dentro de haveSeq (intercalando) */
function isSubsequence(needSeq, haveSeq) {
  let i = 0;
  for (const item of haveSeq) {
    if (item === needSeq[i]) i++;
    if (i === needSeq.length) return true;
  }
  return needSeq.length === 0;
}

function hasAll(haveSeq, requiredSeq) {
  const have = new Set(haveSeq);
  return requiredSeq.every(r => have.has(r));
}

/** Validação de brinquedos: válidos e sem duplicatas */
function validarBrinquedos(listaBrinquedos) {
  if (hasDuplicates(listaBrinquedos)) return false;
  return listaBrinquedos.every(b => BRINQUEDOS_VALIDOS.has(b));
}

/**
 * Canonicaliza a lista de animais:
 * - aceita nomes em qualquer caixa
 * - mapeia para o nome canônico do objeto ANIMAIS
 * - falha se algum for inválido ou se houver duplicatas após canonicalização
 */
function canonicalizarAnimais(listaRaw) {
  const mapeados = [];
  for (const raw of listaRaw) {
    const canon = ANIMAL_NAME_BY_UPPER[raw.toUpperCase()];
    if (!canon) return { ok: false, erro: 'Animal inválido' };
    mapeados.push(canon);
  }
  if (hasDuplicates(mapeados)) return { ok: false, erro: 'Animal inválido' };
  return { ok: true, lista: mapeados };
}

// ----------------- CLASSE PRINCIPAL -----------------
class AbrigoAnimais {
  /**
   * @param {string} brinquedosPessoa1 - ex: 'RATO,BOLA'
   * @param {string} brinquedosPessoa2 - ex: 'RATO,NOVELO'
   * @param {string} ordemAnimais - ex: 'Rex,Fofo'
   * @returns {{lista: string[]} | {erro: string}}
   */
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // 1) Brinquedos
    const p1 = toToyTokens(brinquedosPessoa1);
    const p2 = toToyTokens(brinquedosPessoa2);
    if (!validarBrinquedos(p1) || !validarBrinquedos(p2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // 2) Animais (case-insensitive -> canônicos)
    const ordemRaw = toAnimalTokensRaw(ordemAnimais);
    const canon = canonicalizarAnimais(ordemRaw);
    if (!canon.ok) {
      return { erro: canon.erro };
    }
    const ordem = canon.lista;

    // Estados das pessoas
    const pessoa = {
      1: { count: 0, catToySet: new Set() }, // brinquedos de gatos já adotados (para a regra de "gatos não dividem")
      2: { count: 0, catToySet: new Set() },
    };

    // Resultado
    const atribuicoes = new Map(); // animal -> 'pessoa 1' | 'pessoa 2' | 'abrigo' | 'pendente-loco'
    const pendenciasLoco = [];     // [{ animal: 'Loco', candidatos: [1,2] }]

    const podeAdotarComRestricoes = (personId, animalInfo) => {
      // Limite de 3 animais
      if (pessoa[personId].count >= 3) return false;

      // Gatos: mesma pessoa não pode adotar dois gatos que compartilhem brinquedos favoritos
      if (animalInfo.especie === 'gato') {
        for (const toy of animalInfo.favoritos) {
          if (pessoa[personId].catToySet.has(toy)) return false;
        }
      }
      return true;
    };

    const efetivarAdocao = (personId, animalNome, animalInfo) => {
      atribuicoes.set(animalNome, `pessoa ${personId}`);
      pessoa[personId].count += 1;
      if (animalInfo.especie === 'gato') {
        for (const toy of animalInfo.favoritos) {
          pessoa[personId].catToySet.add(toy);
        }
      }
    };

    // Processar na ordem informada
    for (const animalNome of ordem) {
      const animal = ANIMAIS[animalNome];
      const favs = animal.favoritos;

      const p1Sub = isSubsequence(favs, p1);
      const p2Sub = isSubsequence(favs, p2);

      if (animal.especial === 'loco') {
        // Loco: se alguém satisfaz subsequência, trata como comum
        const p1All = hasAll(p1, favs);
        const p2All = hasAll(p2, favs);

        const p1PodeComum = p1Sub && podeAdotarComRestricoes(1, animal);
        const p2PodeComum = p2Sub && podeAdotarComRestricoes(2, animal);

        if (p1PodeComum && p2PodeComum) {
          atribuicoes.set(animalNome, 'abrigo');
          continue;
        }
        if (p1PodeComum && !p2PodeComum) { efetivarAdocao(1, animalNome, animal); continue; }
        if (p2PodeComum && !p1PodeComum) { efetivarAdocao(2, animalNome, animal); continue; }

        // Ordem relaxada (qualquer ordem), mas somente COM companhia
        const p1RelaxAgora = p1All && pessoa[1].count > 0 && podeAdotarComRestricoes(1, animal);
        const p2RelaxAgora = p2All && pessoa[2].count > 0 && podeAdotarComRestricoes(2, animal);

        if (p1RelaxAgora && p2RelaxAgora) { atribuicoes.set(animalNome, 'abrigo'); continue; }
        if (p1RelaxAgora && !p2RelaxAgora) { efetivarAdocao(1, animalNome, animal); continue; }
        if (p2RelaxAgora && !p1RelaxAgora) { efetivarAdocao(2, animalNome, animal); continue; }

        // Ninguém tem companhia ainda: deixa pendente se alguém tiver todos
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

      // Animais comuns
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

    // Resolver pendências do Loco
    for (const pend of pendenciasLoco) {
      const animalNome = pend.animal;
      if (atribuicoes.get(animalNome) !== 'pendente-loco') continue;

      const animal = ANIMAIS[animalNome];
      const candidatosComCompanhia = pend.candidatos.filter(pid => pessoa[pid].count > 0);

      if (candidatosComCompanhia.length >= 2) {
        atribuicoes.set(animalNome, 'abrigo');
      } else if (candidatosComCompanhia.length === 1) {
        const pid = candidatosComCompanhia[0];
        if (pessoa[pid].count >= 3) {
          atribuicoes.set(animalNome, 'abrigo');
        } else {
          efetivarAdocao(pid, animalNome, animal);
        }
      } else {
        atribuicoes.set(animalNome, 'abrigo');
      }
    }

    // Lista final em ordem alfabética (apenas dos animais informados)
    const lista = ordem
      .slice()
      .sort((a, b) => a.localeCompare(b))
      .map(nome => {
        const destino = atribuicoes.get(nome);
        if (destino === 'pessoa 1' || destino === 'pessoa 2') return `${nome} - ${destino}`;
        return `${nome} - abrigo`;
      });

    return { lista };
  }
}

// Exigido pelo enunciado
export { AbrigoAnimais as AbrigoAnimais };
