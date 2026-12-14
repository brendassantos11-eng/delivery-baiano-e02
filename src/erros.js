export class ErroValidacao extends Error {
constructor(mensagem) {
    super(mensagem);
    this.name = "ErroValidacao";
}
}

export class ErroNaoEncontrado extends Error {
constructor(mensagem) {
    super(mensagem);
    this.name = "ErroNaoEncontrado";
}
}

export class ErroNaoAutenticado extends Error {
constructor(mensagem = "Usuário não autenticado") {
    super(mensagem);
    this.name = "ErroNaoAutenticado";
}
}
// Provou quem é, mas o perfil não pode (403)
export class ErroSemPermissao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroSemPermissao";
  }
}
