import {Jogo} from "../dominio/jogo"

let jogo : Jogo;

function mostrarModosDeJogo(raiz: HTMLElement): void{
  raiz.innerHTML = `
  <section id="modos" class="tela-jogador">
    <button id="btn-sobrevivencia"> Sobrevivência</button>
    <button id="btn-duelo"> Duelo 1x1</button>
    <button id="btn-equipe"> Equipes 2x2</button>
  </section>
  `

  const btnSobrevivencia = raiz.querySelector('#btn-sobrevivencia') as HTMLButtonElement;
  const btnDuelo = raiz.querySelector('#btn-duelo') as HTMLButtonElement;
  const btnEquipe= raiz.querySelector('#btn-equipe') as HTMLButtonElement;

  btnSobrevivencia?.addEventListener('click', () => {
    jogo = new Jogo("Sobrevivência", 1);
    mostrarTelaJogador(raiz);
  });

  btnDuelo?.addEventListener('click', () => {
    jogo = new Jogo("Duelo", 2);
    mostrarTelaJogador(raiz);
  });

  btnEquipe?.addEventListener('click', () => {
    jogo = new Jogo("Equipe", 4);
    mostrarTelaJogador(raiz);
  });
}

function mostrarTelaJogador(raiz: HTMLElement): void {
  raiz.innerHTML = `
    <section id="tela" class="tela-jogador">
      <h2>Jogador ${jogo.personagens.length + 1}</h2>
      <label>Nome:
        <input id="nome" type="text" placeholder="Digite o nome" />
      </label>
      <label>Classe:
        <select id="classe">
          <option value="Guerreiro">Guerreiro</option>
          <option value="Mago">Mago</option>
        </select>
      </label>
      <button id="btn-proximo">Próximo</button>
      <p id="erro" class="erro escondido"></p>
    </section>
  `

  const btnProximo = raiz.querySelector('#btn-proximo') as HTMLButtonElement
  const erroEl = raiz.querySelector('#erro') as HTMLParagraphElement

  btnProximo?.addEventListener('click', () => {
    erroEl.classList.add('escondido')
    erroEl.textContent = ''

    const nome = (raiz.querySelector('#nome') as HTMLInputElement).value.trim()
    const classe = (raiz.querySelector('#classe') as HTMLSelectElement).value

    try {
      jogo.criarPersonagem(nome, classe);
      if(jogo.personagens.length < jogo.qtdeJogadores) mostrarTelaJogador(raiz);
      else mostrarTelaBatalha(raiz);
    } catch (e: unknown) {
      const erro = e as Error
      erroEl.textContent = `${erro.name}: ${erro.message}`;
      erroEl.classList.remove('escondido');
    }
  });
}

function mostrarTelaBatalha(raiz: HTMLElement){
  raiz.innerHTML = ``;
}

export function iniciarApp(raiz: HTMLElement): void {
  raiz.innerHTML = `
    <section id="tela-inicial" >
      <h1>Arena de Batalha</h1>
      <button id="btn-jogar">Jogar</button>
    </section>
  `;

  const btnJogar = raiz.querySelector('#btn-jogar') as HTMLButtonElement;

  btnJogar?.addEventListener('click', () => {
    mostrarModosDeJogo(raiz);
  });
}