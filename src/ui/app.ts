function mostrarTelaJogador1(raiz: HTMLElement): void {
  raiz.innerHTML = `
    <section id="tela-j1" class="tela-j">
      <h2>Jogador 1</h2>
      <label>Nome:
        <input id="nome-j1" type="text" placeholder="Digite o nome" />
      </label>
      <label>Classe:
        <select id="classe-j1">
          <option value="guerreiro">Guerreiro</option>
          <option value="mago">Mago</option>
        </select>
      </label>
      <button id="btn-proximo-j1">Próximo</button>
      <p id="erro-j1" class="erro escondido"></p>
    </section>
  `

  const btnProximo = raiz.querySelector('#btn-proximo-j1') as HTMLButtonElement
  const erroEl = raiz.querySelector('#erro-j1') as HTMLParagraphElement

  btnProximo?.addEventListener('click', () => {
    erroEl.classList.add('escondido')
    erroEl.textContent = ''

    const nome = (raiz.querySelector('#nome-j1') as HTMLInputElement).value.trim()
    const classe = (raiz.querySelector('#classe-j1') as HTMLSelectElement).value

    try {
      // TODO: INSTANCIAR JOGADOR 1 (quando Guerreiro/Mago existirem)
      // const jogador1 = criarPersonagem(nome, classe)
      // window.__jogador1 = jogador1

      mostrarTelaJogador2(raiz)
    } catch (e: unknown) {
      // TODO: ISTO VAI EXIBIR A EXCEÇÃO NA TELA (I1.11)
      const erro = e as Error
      erroEl.textContent = `${erro.name}: ${erro.message}`
      erroEl.classList.remove('escondido')
    }
  })
}

function mostrarTelaJogador2(raiz: HTMLElement): void {
  raiz.innerHTML = `
    <section id="tela-j2" class="tela-j">
      <h2>Jogador 2</h2>
      <label>Nome:
        <input id="nome-j2" type="text" placeholder="Digite o nome" />
      </label>
      <label>Classe:
        <select id="classe-j2">
          <option value="guerreiro">Guerreiro</option>
          <option value="mago">Mago</option>
        </select>
      </label>
      <button id="btn-iniciar-batalha">Iniciar Batalha</button>
      <button id="btn-voltar-j1">Voltar</button>
      <p id="erro-j2" class="erro escondido"></p>
    </section>
  `

  const btnIniciar = raiz.querySelector('#btn-iniciar-batalha') as HTMLButtonElement
  const btnVoltar = raiz.querySelector('#btn-voltar-j1') as HTMLButtonElement
  const erroEl = raiz.querySelector('#erro-j2') as HTMLParagraphElement

  btnVoltar?.addEventListener('click', () => {
    mostrarTelaJogador1(raiz)
  })

  btnIniciar?.addEventListener('click', () => {
    erroEl.classList.add('escondido')
    erroEl.textContent = ''

    const nome = (raiz.querySelector('#nome-j2') as HTMLInputElement).value.trim()
    const classe = (raiz.querySelector('#classe-j2') as HTMLSelectElement).value

    try {
      // TODO: INSTANCIAR JOGADOR 2 + CRIAR BATALHA (espera I1.6/I1.7)
      // const jogador2 = criarPersonagem(nome, classe)
      // const batalha = new Batalha(window.__jogador1, jogador2)

      // TODO: MOSTRAR A ARENA (espera I1.10)
      // mostrarArena(raiz, batalha)
    } catch (e: unknown) {
      const erro = e as Error
      erroEl.textContent = `${erro.name}: ${erro.message}`
      erroEl.classList.remove('escondido')
    }
  })
}

// function MostrarTelaBatalha(raiz: HTMLElement, batalha: Batalha){
//     ...
// }

export function iniciarApp(raiz: HTMLElement): void {
  raiz.innerHTML = `
    <section id="tela-inicial" >
      <h1>Arena de Batalha</h1>
      <button id="btn-jogar">Jogar</button>
    </section>
  `

  const btnJogar = raiz.querySelector('#btn-jogar') as HTMLButtonElement

  btnJogar?.addEventListener('click', () => {
    mostrarTelaJogador1(raiz)
  })
}