const cardapio = [
{ id: 1, nome: "Acarajé", preco: 1200, estoque: 10, ativo: true, categoria: "entrada" },
{ id: 2, nome: "Abará", preco: 1000, estoque: 10, ativo: true, categoria: "entrada" },
{ id: 3, nome: "Moqueca de peixe", preco: 4200, estoque: 8, ativo: true, categoria: "prato principal" },
{ id: 4, nome: "Bobó de camarão", preco: 5450, estoque: 0, ativo: false, categoria: "prato principal" },
{ id: 5, nome: "Vatapá", preco: 3500, estoque: 5, ativo: true, categoria: "prato principal" },
{ id: 6, nome: "Cocada", preco: 800, estoque: 15, ativo: true, categoria: "sobremesa" },
];

export function listarAtivos() {
return cardapio.filter((p) => p.ativo);
}

export function buscarProduto(id) {
return cardapio.find((p) => p.id === id);
}

export default cardapio;