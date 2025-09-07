// Testes — Desafio Abrigo de Animais (Autor: Jorgyvan Lima)
import { AbrigoAnimais } from '../src/abrigo-animais.js';

describe('AbrigoAnimais', () => {
  const abrigo = new AbrigoAnimais();

  test('Caso válido do enunciado', () => {
    const res = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(res).toEqual({
      lista: ['Fofo - abrigo', 'Rex - pessoa 1']
    });
  });

  test('Caso inválido: animal inexistente', () => {
    const res = abrigo.encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(res).toEqual({ erro: 'Animal inválido' });
  });

  test('Caso inválido: brinquedo duplicado', () => {
    const res = abrigo.encontraPessoas('RATO,RATO', 'BOLA', 'Rex');
    expect(res).toEqual({ erro: 'Brinquedo inválido' });
  });

  test('Empate: ambos podem adotar -> abrigo', () => {
    const res = abrigo.encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex');
    expect(res).toEqual({ lista: ['Rex - abrigo'] });
  });

  test('Intercalação de brinquedos é aceita (subsequência)', () => {
    const res = abrigo.encontraPessoas('LASER,RATO,CAIXA,BOLA', 'NOVELO', 'Rex');
    expect(res).toEqual({ lista: ['Rex - pessoa 1'] });
  });

  test('Gatos não compartilham brinquedos: mesma pessoa não leva dois gatos com favoritos em comum', () => {
    const res = abrigo.encontraPessoas('BOLA,LASER,RATO', '', 'Mimi,Zero');
    const esperado = ['Mimi - pessoa 1', 'Zero - abrigo'].sort();
    expect(res.lista.sort()).toEqual(esperado);
  });

  // ✅ Ajustado para que Bebe seja de fato adotável (LASER → RATO → BOLA na ordem)
  test('Limite de 3 animais por pessoa', () => {
    const res = abrigo.encontraPessoas(
      'LASER,RATO,BOLA,CAIXA,NOVELO', // agora Bebe pode ser adotado
      '',
      'Rex,Bola,Bebe,Zero'
    );
    // pessoa 1 pega 3 primeiros; Zero vai pro abrigo
    expect(res.lista.sort()).toEqual(
      ['Bebe - pessoa 1', 'Bola - pessoa 1', 'Rex - pessoa 1', 'Zero - abrigo'].sort()
    );
  });

  test('Loco: subsequência ok mesmo sem companhia', () => {
    const res = abrigo.encontraPessoas('SKATE,RATO', '', 'Loco');
    expect(res).toEqual({ lista: ['Loco - pessoa 1'] });
  });

  test('Loco: sem subsequência, mas com companhia (ordem relaxada)', () => {
    const res = abrigo.encontraPessoas('RATO,SKATE,BOLA', '', 'Loco,Rex');
    expect(res.lista.sort()).toEqual(['Loco - pessoa 1', 'Rex - pessoa 1'].sort());
  });

  // ✅ Ajustado: ambos têm companhia e têm os brinquedos do Loco (sem subsequência) -> abrigo
  test('Loco: ambos têm companhia e têm os brinquedos -> abrigo', () => {
    const res = abrigo.encontraPessoas(
      'RATO,BOLA,SKATE',          // p1: adota Rex; tem RATO e SKATE (ordem não é SKATE→RATO)
      'CAIXA,NOVELO,RATO,SKATE',  // p2: adota Bola; tem RATO e SKATE (ordem não é SKATE→RATO)
      'Rex,Bola,Loco'             // ambos ganham companhia antes do Loco
    );
    // Como ambos têm companhia e ambos têm todos os brinquedos (mas sem subsequência),
    // o Loco aplica a regra "relaxada" para os dois -> empate -> abrigo
    expect(res.lista.includes('Loco - abrigo')).toBe(true);
  });
});
