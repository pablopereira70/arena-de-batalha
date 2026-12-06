export class NomeInvalidoError extends Error{
    constructor(){
        super("Nome do Personagem Inválido!")
    }
}


export class AtributoInvalidoError extends Error{
    constructor(){
        super("Atributo Inválido!")
    }
}