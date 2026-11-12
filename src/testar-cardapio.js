const assert = require('assert');
<<<<<<< HEAD
const cardapio = require('./cardapio');
=======
const cardapio = require('./dados/cardapio');
>>>>>>> origin/main

assert(Array.isArray(cardapio), 'cardapio deve ser um array');
assert(cardapio.length > 0, 'cardapio não pode estar vazio');

<<<<<<< HEAD
cardapio.forEach((prato, i) => {
  assert(
    typeof prato.nome === 'string' && prato.nome.trim() !== '',
    `prato ${i}: nome deve ser texto não vazio`
  );
  assert(
    typeof prato.preco === 'number' && prato.preco > 0,
    `prato ${i} (${prato.nome}): preco deve ser número maior que 0`
  );
  assert(
    typeof prato.categoria === 'string' && prato.categoria.trim() !== '',
    `prato ${i} (${prato.nome}): categoria deve ser texto não vazio`
  );
});

const nomesNormalizados = cardapio.map((p) => p.nome.trim().toLowerCase());
assert(
  new Set(nomesNormalizados).size === nomesNormalizados.length,
  'há pratos com nome repetido'
=======

cardapio.forEach((prato, i) => {
assert(
    typeof prato.nome === 'string' && prato.nome.trim() !== '',
    `prato ${i}: nome deve ser texto não vazio`
);
assert(
    typeof prato.preco === 'number' && prato.preco > 0,
    `prato ${i} (${prato.nome}): preco deve ser número maior que 0`
);
assert(
    typeof prato.categoria === 'string' && prato.categoria.trim() !== '',
    `prato ${i} (${prato.nome}): categoria deve ser texto não vazio`
);
});


const nomesNormalizados = cardapio.map((p) => p.nome.trim().toLowerCase());
assert(
new Set(nomesNormalizados).size === nomesNormalizados.length,
'há pratos com nome repetido'
>>>>>>> origin/main
);

console.log(`✅ testar-cardapio: ${cardapio.length} pratos verificados com sucesso!`);