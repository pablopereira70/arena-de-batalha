import type { Batalha } from "../dominio/batalhas/batalha";
import {Jogo} from "../dominio/jogo"
import type { Personagem } from "../dominio/personagens/personagem";
import { Guerreiro } from "../dominio/personagens/guerreiro";
import { Mago, custo_mana } from "../dominio/personagens/mago";
import { Arqueiro } from "../dominio/personagens/arqueiro";
import { Vampiro, recuperacao_vida_vampiro } from "../dominio/personagens/vampiro";
import { Barbaro } from "../dominio/personagens/barbaro";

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
  const btnEquipe = raiz.querySelector('#btn-equipe') as HTMLButtonElement;

  btnSobrevivencia?.addEventListener('click', () => {
    jogo = new Jogo("Solo", 1);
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
      <h2>Jogador ${jogo.contarPersonagens() + 1}</h2>
      <label>Nome:
        <input id="nome" type="text" placeholder="Digite o nome" />
      </label>
      <label>Classe:
        <select id="classe">
          <option value="Guerreiro">Guerreiro</option>
          <option value="Mago">Mago</option>
          <option value="Arqueiro">Arqueiro</option>
          <option value="Vampiro">Vampiro</option>
          <option value="Barbaro">Bárbaro</option>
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
      if(jogo.contarPersonagens() < jogo.qtdeJogadores) mostrarTelaJogador(raiz);
      else mostrarTelaBatalha(raiz);
    } catch (e: unknown) {
      const erro = e as Error
      erroEl.textContent = `${erro.name}: ${erro.message}`;
      erroEl.classList.remove('escondido');
    }
  });
}

function mostrarTelaBatalha(raiz: HTMLElement){
  raiz.innerHTML = `
  <section id="tela-batalha" class="tela-jogador">
    <button id="btn-manual">Batalha Manual</button>
    <button id="btn-auto">Batalha Automática</button>
  </section>`;

  const btnManual = raiz.querySelector('#btn-manual') as HTMLButtonElement;
  const btnAuto = raiz.querySelector('#btn-auto') as HTMLButtonElement;

  btnManual?.addEventListener('click',() => {
    const batalha = jogo.iniciarBatalha();
    mostrarTelaArena(raiz, batalha, "manual");
  });

  btnAuto?.addEventListener('click', () => {
    const batalha = jogo.iniciarBatalha();
    mostrarTelaArena(raiz, batalha, "automatico");
  });
}

function escapar(texto: string): string {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function classeDoPersonagem(personagem: Personagem): string {
  if (personagem instanceof Mago) return "mago";
  if (personagem instanceof Arqueiro) return "arqueiro";
  if (personagem instanceof Vampiro) return "vampiro";
  if (personagem instanceof Barbaro) return "barbaro";
  if (personagem instanceof Guerreiro) return "guerreiro";
  return "guerreiro";
}

function nomeDaClasse(personagem: Personagem): string {
  if (personagem instanceof Mago) return "Mago";
  if (personagem instanceof Arqueiro) return "Arqueiro";
  if (personagem instanceof Vampiro) return "Vampiro";
  if (personagem instanceof Barbaro) return "Barbaro";
  return "Guerreiro";
}

function spriteDoPersonagem(personagem: Personagem): string {
  return `${import.meta.env.BASE_URL}characters/${classeDoPersonagem(personagem)}.png`;
}

function animarAtaque(elemento: HTMLElement, deslocamentoY: number): void {
  elemento.animate(
    [
      { transform: "translateY(0)" },
      { transform: `translateY(${deslocamentoY}px)` },
      { transform: "translateY(0)" },
    ],
    { duration: 300, easing: "ease-in-out" }
  );
}

function animarDano(elemento: HTMLElement): void {
  elemento.animate(
    [
      { filter: "none" },
      { filter: "sepia(1) saturate(8) hue-rotate(-50deg) brightness(0.9)" },
      { filter: "none" },
    ],
    { duration: 400, easing: "ease-in-out" }
  );
}

function mostrarTelaArena(raiz: HTMLElement, batalha: Batalha, modo: "manual" | "automatico" = "manual"): void {
  const mensagens: string[] = [];
  let ocupado = false;

  function personagens(): Personagem[] {
    return batalha.lados.flat();
  }

  function atualizarLog(): void {
    const log = raiz.querySelector("#log");
    if (!log) return;

    log.innerHTML = "";
    for (const texto of mensagens) {
      const linha = document.createElement("p");
      linha.textContent = texto;
      log.appendChild(linha);
    }
    log.scrollTop = log.scrollHeight;
  }

  function adicionarMensagem(texto: string): void {
    mensagens.push(texto);
    if (mensagens.length > 30) mensagens.shift();
    atualizarLog();
  }

  function limparErro(): void {
    const erroEl = raiz.querySelector("#erro") as HTMLParagraphElement | null;
    if (!erroEl) return;
    erroEl.textContent = "";
    erroEl.classList.add("escondido");
  }

  function mostrarErro(e: unknown): void {
    const erro = e as Error;
    const erroEl = raiz.querySelector("#erro") as HTMLParagraphElement | null;
    if (!erroEl) return;
    erroEl.textContent = `${erro.name}: ${erro.message}`;
    erroEl.classList.remove("escondido");
  }

  function montar(): void {
    const lados = batalha.lados;
    const todos = lados.flat();

    const campoHtml = lados
      .map((lado, indiceLado) => `
        <div class="lado lado-${indiceLado}">
          ${lado
            .map((p) => {
              const indice = todos.indexOf(p);
              return `
                <div class="lutador" data-indice="${indice}">
                  <div class="info">
                    <span class="nome">${escapar(p.nome)}</span>
                    <div class="barra"><div class="preenchimento" data-indice="${indice}"></div></div>
                    <span class="vida" data-indice="${indice}">${p.vida} / ${p.vidaMaxima}</span>
                    ${p instanceof Mago ? `<span class="vida">Mana: ${p.mana} / ${p.manaMaxima}</span>` : ""}
                  </div>
                  <div class="boneco">
                    <img class="sprite" data-indice="${indice}" src="${spriteDoPersonagem(p)}" alt="${escapar(p.nome)}" />
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `)
      .join("");

    raiz.innerHTML = `
      <section id="arena">
        <div class="campo">${campoHtml}</div>
        <div id="turno" class="turno"></div>
        <div id="log" class="log" aria-live="polite"></div>
        <div id="acoes" class="acoes"></div>
        <p id="erro" class="erro escondido"></p>
      </section>
    `;

    atualizar();
    atualizarLog();
  }

  function atualizar(): void {
    const todos = personagens();

    for (let indice = 0; indice < todos.length; indice++) {
      const p = todos[indice];
      const porcentagem = Math.max(0, (p.vida / p.vidaMaxima) * 100);

      const preenchimento = raiz.querySelector(`.preenchimento[data-indice="${indice}"]`) as HTMLDivElement | null;
      if (preenchimento) preenchimento.style.width = `${porcentagem}%`;

      const textoVida = raiz.querySelector(`.vida[data-indice="${indice}"]`) as HTMLSpanElement | null;
      if (textoVida) textoVida.textContent = `${p.vida} / ${p.vidaMaxima}`;
    }

    raiz.querySelectorAll(".lutador").forEach((el) => {
      const elemento = el as HTMLElement;
      const indice = Number(elemento.dataset.indice);
      const p = todos[indice];
      elemento.classList.toggle("morto", !p || !p.estaVivo());
    });

    const turnoEl = raiz.querySelector("#turno") as HTMLDivElement | null;
    if (turnoEl) {
      if (batalha.estado === "encerrada") {
        turnoEl.textContent = batalha.vencedor ? `Vencedor: ${batalha.vencedor.nome}` : "Batalha encerrada";
      } else {
        turnoEl.innerHTML = `Turno de <strong>${escapar(batalha.turnoAtual.nome)}</strong>`;
      }
    }

    raiz.querySelectorAll(".lutador").forEach((el) => el.classList.remove("em-turno"));
    if (batalha.estado === "em andamento") {
      const indiceTurno = todos.indexOf(batalha.turnoAtual);
      if (indiceTurno >= 0) {
        const el = raiz.querySelector(`.lutador[data-indice="${indiceTurno}"]`);
        if (el) el.classList.add("em-turno");
      }
    }

    const acoes = raiz.querySelector("#acoes") as HTMLDivElement | null;
    if (!acoes) return;

    acoes.innerHTML = "";

    const botaoAtacar = document.createElement("button");
    botaoAtacar.textContent = "Atacar";
    botaoAtacar.disabled = ocupado || modo === "automatico" || batalha.estado === "encerrada";
    botaoAtacar.addEventListener("click", atacarManualmente);
    acoes.appendChild(botaoAtacar);

    // Botão extra só quando o personagem do turno for um Mago.
    const atacante = batalha.turnoAtual;
    if (atacante instanceof Mago) {
      const botaoMana = document.createElement("button");
      botaoMana.textContent = "Recuperar Mana";
      botaoMana.disabled =
        ocupado ||
        modo === "automatico" ||
        batalha.estado === "encerrada" ||
        atacante.mana >= atacante.manaMaxima;
      botaoMana.addEventListener("click", () => recuperarManaManualmente(atacante));
      acoes.appendChild(botaoMana);
    }

    // Botão extra só quando o personagem do turno for um Vampiro.
    if (atacante instanceof Vampiro) {
      const botaoVida = document.createElement("button");
      botaoVida.textContent = `Recuperar Vida (+${recuperacao_vida_vampiro})`;
      botaoVida.disabled =
        ocupado ||
        modo === "automatico" ||
        batalha.estado === "encerrada" ||
        atacante.vida >= atacante.vidaMaxima;
      botaoVida.addEventListener("click", () => recuperarVidaManualmente(atacante));
      acoes.appendChild(botaoVida);
    }
  }

  function mostrarResultadoSeEncerrou(): void {
    if (batalha.estado !== "encerrada") return;
    if (batalha.vencedor) adicionarMensagem(`${batalha.vencedor.nome} venceu!`);
    window.setTimeout(() => mostrarTelaResultado(raiz, batalha), 700);
  }

  function executarAtaque(): void {
    if (ocupado || batalha.estado === "encerrada") return;

    const atacante = batalha.turnoAtual;

    if (modo === "automatico" && atacante instanceof Mago && atacante.mana < custo_mana) {
      recuperarManaAutomaticamente(atacante);
      return;
    }

    limparErro();
    ocupado = true;

    const todosAntes = personagens();
    const indiceAtacante = todosAntes.indexOf(atacante);
    const spriteAtacante = raiz.querySelector(`.sprite[data-indice="${indiceAtacante}"]`) as HTMLImageElement | null;

    const vidaAntes = new Map<Personagem, number>();
    for (const p of todosAntes) vidaAntes.set(p, p.vida);

    const bonusAntes = new Map<Barbaro, number>();
    for (const p of todosAntes) {
      if (p instanceof Barbaro) bonusAntes.set(p, p.bonusAtaque);
    }

    try {
      batalha.atacar();
    } catch (e: unknown) {
      ocupado = false;
      atualizar();
      mostrarErro(e);
      return;
    }

    const alvos: Array<{ indice: number; perda: number }> = [];
    for (const p of todosAntes) {
      const antes = vidaAntes.get(p) ?? p.vida;
      if (p.vida < antes) alvos.push({ indice: todosAntes.indexOf(p), perda: antes - p.vida });
    }

    const indiceLadoAtacante = batalha.lados.findIndex((lado) => lado.includes(atacante));
    if (spriteAtacante) animarAtaque(spriteAtacante, indiceLadoAtacante === 1 ? 40 : -40);

    if (alvos.length === 0) adicionarMensagem(`${atacante.nome} atacou, mas não causou dano.`);

    for (const alvo of alvos) {
      const spriteAlvo = raiz.querySelector(`.sprite[data-indice="${alvo.indice}"]`) as HTMLImageElement | null;
      if (spriteAlvo) animarDano(spriteAlvo);

      const atingido = todosAntes[alvo.indice];
      const critico = atacante instanceof Arqueiro && atacante.ultimoAtaqueCritico;
      if (atingido) {
        adicionarMensagem(`${atacante.nome} causou ${alvo.perda} de dano em ${atingido.nome}${critico ? " (crítico!)" : ""}.`);

        if (atacante instanceof Vampiro) {
          const curaReal = atacante.vida - (vidaAntes.get(atacante) ?? atacante.vida);
          if (curaReal > 0) adicionarMensagem(`${atacante.nome} recuperou ${curaReal} de vida ao drenar ${atingido.nome}.`);
        }
      }
    }

    for (const [barbaro, bonus] of bonusAntes) {
      if (barbaro.bonusAtaque > bonus) {
        adicionarMensagem(`${barbaro.nome} está com +${barbaro.bonusAtaque} de ataque.`);
      }
    }

    window.setTimeout(() => {
      ocupado = false;
      montar();

      if (batalha.estado === "encerrada") {
        mostrarResultadoSeEncerrou();
        return;
      }

      if (modo === "automatico") window.setTimeout(executarAtaque, 450);
    }, 420);
  }

  function atacarManualmente(): void {
    executarAtaque();
  }

  function recuperarManaManualmente(atacante: Mago): void {
    if (ocupado || batalha.estado === "encerrada") return;
    if (atacante.mana >= atacante.manaMaxima) return;

    limparErro();
    ocupado = true;

    const manaAntes = atacante.mana;
    atacante.recuperarMana();
    adicionarMensagem(`${atacante.nome} recuperou ${atacante.mana - manaAntes} de mana.`);

    try {
      batalha.passarTurno();
    } catch (e: unknown) {
      ocupado = false;
      atualizar();
      mostrarErro(e);
      return;
    }

    window.setTimeout(() => {
      ocupado = false;
      montar();
    }, 320);
  }

  function recuperarVidaManualmente(atacante: Vampiro): void {
    if (ocupado || batalha.estado === "encerrada") return;
    if (atacante.vida >= atacante.vidaMaxima) return;

    limparErro();
    ocupado = true;

    const vidaAntes = atacante.vida;
    atacante.recuperarVida(recuperacao_vida_vampiro);
    adicionarMensagem(`${atacante.nome} recuperou ${atacante.vida - vidaAntes} de vida.`);

    try {
      batalha.passarTurno();
    } catch (e: unknown) {
      ocupado = false;
      atualizar();
      mostrarErro(e);
      return;
    }

    window.setTimeout(() => {
      ocupado = false;
      montar();
    }, 320);
  }

  function recuperarManaAutomaticamente(atacante: Mago): void {
    limparErro();
    ocupado = true;

    const manaAntes = atacante.mana;
    atacante.recuperarMana();
    adicionarMensagem(`${atacante.nome} recuperou ${atacante.mana - manaAntes} de mana.`);
    batalha.passarTurno();

    window.setTimeout(() => {
      ocupado = false;
      montar();
      if (batalha.estado === "em andamento") window.setTimeout(executarAtaque, 450);
    }, 420);
  }

  montar();
  adicionarMensagem("Batalha iniciada!");

  if (modo === "automatico") window.setTimeout(executarAtaque, 600);
}

function mostrarTelaResultado(raiz: HTMLElement, batalha: Batalha): void {
  const vencedor = batalha.vencedor;
  const vitorias = (batalha as unknown as { vitorias?: number }).vitorias;
  const lados = batalha.lados;

  const modo: "solo" | "equipe" | "duelo" =
    typeof vitorias === "number" ? "solo" : lados.some((lado) => lado.length > 1) ? "equipe" : "duelo";

  const indiceLadoVencedor = vencedor ? lados.findIndex((lado) => lado.includes(vencedor)) : -1;

  const rotulos =
    modo === "solo" ? ["Você", "Oponente"] : modo === "equipe" ? ["Time A", "Time B"] : ["Jogador 1", "Jogador 2"];

  let titulo = "Batalha encerrada";
  if (vencedor) {
    if (modo === "solo") titulo = indiceLadoVencedor === 0 ? "Você venceu!" : "Você foi derrotado!";
    else if (modo === "equipe") titulo = `${rotulos[indiceLadoVencedor] ?? "Time"} venceu!`;
    else titulo = `Vencedor: ${vencedor.nome}`;
  }

  let subtitulo = "";
  if (modo === "solo" && typeof vitorias === "number") {
    subtitulo = `Você derrotou ${vitorias} oponente${vitorias === 1 ? "" : "s"}.`;
  } else if (modo === "equipe" && vencedor) {
    subtitulo = `Último sobrevivente: ${vencedor.nome}`;
  }

  const vencedorHtml = vencedor
    ? `
      <div class="resultado-vencedor">
        <img src="${spriteDoPersonagem(vencedor)}" alt="${escapar(vencedor.nome)}" />
        <h2>${escapar(titulo)}</h2>
        ${subtitulo ? `<p class="resultado-subtitulo">${escapar(subtitulo)}</p>` : ""}
      </div>
    `
    : `<h2>${escapar(titulo)}</h2>`;

  const timesHtml = lados
    .map((lado, indiceLado) => {
      const ehVencedor = indiceLado === indiceLadoVencedor;
      const corBarra = indiceLado === 0 ? "#4caf50" : "#f44336";

      const lutadores = lado
        .map((p) => {
          const porcentagem = Math.max(0, (p.vida / p.vidaMaxima) * 100);
          return `
            <div class="resultado-lutador ${p.estaVivo() ? "" : "morto"}">
              <img src="${spriteDoPersonagem(p)}" alt="${escapar(p.nome)}" />
              <div class="dados">
                <div class="linha">
                  <span>${escapar(p.nome)}</span>
                  <span>${p.estaVivo() ? "Vivo" : "Derrotado"}</span>
                </div>
                <div class="barra">
                  <div class="preenchimento" style="width:${porcentagem}%; background:${corBarra}"></div>
                </div>
                <div class="linha"><span>${p.vida} / ${p.vidaMaxima}</span></div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="resultado-time ${ehVencedor ? "vencedor" : ""}">
          <h3>${escapar(rotulos[indiceLado] ?? `Time ${indiceLado + 1}`)}</h3>
          <div class="resultado-lista">${lutadores}</div>
        </div>
      `;
    })
    .join("");

  raiz.innerHTML = `
    <section id="tela-resultado" class="tela-jogador">
      ${vencedorHtml}
      <div class="resultado-times">${timesHtml}</div>
      <div class="resultado-acoes">
        <button id="btn-jogar-novamente">Jogar novamente</button>
        <button id="btn-trocar-modo">Trocar modo</button>
      </div>
    </section>
  `;

  raiz.querySelector("#btn-jogar-novamente")?.addEventListener("click", () => jogarNovamente(raiz));
  raiz.querySelector("#btn-trocar-modo")?.addEventListener("click", () => mostrarModosDeJogo(raiz));
}

function jogarNovamente(raiz: HTMLElement): void {
  const anteriores = jogo.personagens.map((p) => ({ nome: p.nome, classe: nomeDaClasse(p) }));
  const novoJogo = new Jogo(jogo.modoDeJogo, jogo.qtdeJogadores);

  for (const p of anteriores) novoJogo.criarPersonagem(p.nome, p.classe);

  if (novoJogo.contarPersonagens() !== anteriores.length) {
    mostrarModosDeJogo(raiz);
    return;
  }

  jogo = novoJogo;
  mostrarTelaBatalha(raiz);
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