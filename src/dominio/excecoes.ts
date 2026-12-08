export class NomeInvalidoError extends Error{
    constructor(){
        super("Nome do Personagem Inválido!")
        this.name = "NomeInvalidoError";
    }
}


export class AtributoInvalidoError extends Error{
    constructor(message: string){
        super(message);
        this.name = "AtributoInvalidoError";
    }
}


export class ParticipanteInvalidoError extends Error{
    constructor(message: string){
        super(message);
        this.name = "ParticipanteInvalidoError";
    }
}


export class BatalhaEncerradaError extends Error{
    constructor(message: string){
        super(message);
        this.name = "BatalhaEncerradaError";
    }
}


export class AcaoInvalidaError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AcaoInvalidaError";
    }
}


export class BatalhaSemVencedorError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "BatalhaSemVencedorError";
    }
}


export class ManaInsuficienteError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ManaInsuficienteError";
    }
}