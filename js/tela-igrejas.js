/* =========================================================
   TELA 2: IGREJAS
   ========================================================= */

const seletor = document.getElementById("escolha-igreja");
// A pessoa escolhe como procurar: por região, por bairro ou por matriz (paróquia)
const semBairro = i => i.bairro === "Nova Serrana" || i.bairro === "Zona rural";   // lugar não informado
const bairroCurto = i => i.bairro.replace(/^Bairro /, "");
const porNome = (a, b) => a.nome.localeCompare(b.nome, "pt-BR");
const porBairro = (a, b) => bairroCurto(a).localeCompare(bairroCurto(b), "pt-BR") || porNome(a, b);
function grupoDeIgrejas(titulo, lista, texto) {
  if (!lista.length) return;
  const grupo = document.createElement("optgroup");
  grupo.label = titulo;
  lista.forEach(i => {
    const op = document.createElement("option");
    op.value = i.id;
    op.textContent = texto(i);
    grupo.appendChild(op);
  });
  seletor.appendChild(grupo);
}

// O nome da igreja vem primeiro; o lugar, depois do traço
function rotulo(i) {
  if (semBairro(i)) return i.nome;
  const lugar = bairroCurto(i);
  if (lugar !== i.nome) return i.nome + " – " + lugar;
  // Nome igual ao do lugar: só repete se houver outra igreja com o mesmo nome
  return igrejas.some(o => o !== i && o.nome === i.nome) ? i.nome + " – bairro " + lugar : i.nome;
}

const botoesModo = document.getElementById("modos");
function montarLista(modo) {
  const escolhida = seletor.value || "1";   // começa na Matriz São Sebastião
  seletor.innerHTML = "";
  if (modo === "matriz") {
    // A matriz primeiro, depois as outras igrejas dela
    const ehMatriz = i => i.nome.startsWith("Matriz ");
    [...new Set(igrejas.map(i => i.paroquia))].forEach(paroquia => {
      const daParoquia = igrejas.filter(i => i.paroquia === paroquia)
        .sort((a, b) => ehMatriz(b) - ehMatriz(a) || porNome(a, b));
      grupoDeIgrejas("Matriz " + paroquia, daParoquia, rotulo);
    });
  } else if (modo === "regiao") {
    const jaListadas = [];
    Object.entries(REGIOES).forEach(([regiao, bairros]) => {
      const daRegiao = igrejas.filter(i => bairros.includes(bairroCurto(i))).sort(porBairro);
      jaListadas.push(...daRegiao);
      grupoDeIgrejas(regiao, daRegiao, rotulo);
    });
    grupoDeIgrejas("Região ainda não informada", igrejas.filter(i => !jaListadas.includes(i)).sort(porNome), i => i.nome);
  } else {
    // Um título para cada bairro
    const comBairro = igrejas.filter(i => !semBairro(i)).sort(porBairro);
    [...new Set(comBairro.map(bairroCurto))].forEach(bairro => {
      grupoDeIgrejas(bairro, comBairro.filter(i => bairroCurto(i) === bairro), i => i.nome);
    });
    grupoDeIgrejas("Bairro ainda não informado", igrejas.filter(semBairro).sort(porNome), i => i.nome);
  }
  seletor.value = escolhida;
  botoesModo.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.modo === modo));
}
botoesModo.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  localStorage.setItem("modo-igrejas", b.dataset.modo);   // lembra a escolha
  montarLista(b.dataset.modo);
});
const salvo = localStorage.getItem("modo-igrejas");
montarLista(["regiao", "matriz"].includes(salvo) ? salvo : "bairro");
// Ao escolher uma igreja, o endereço muda junto, para dar para copiar o link dela
function mostrarLinkDaIgreja() {
  history.replaceState(null, "", "#igreja-" + seletor.value);
}
seletor.addEventListener("change", () => {
  mostrarIgreja();
  mostrarLinkDaIgreja();
});

// Mapa pequeno e parado (sem botões): junta os "quadradinhos" do OpenStreetMap
// em volta do ponto da igreja e põe o marcador no meio
function miniMapa(igreja) {
  // Sem ponto confirmado, não mostra mapa. Aberto direto do arquivo (file://), o OpenStreetMap
  // bloqueia as imagens, então também não mostra.
  if (!igreja.ponto || location.protocol === "file:") return "";
  const [lat, lon] = igreja.ponto, zoom = 16, n = 2 ** zoom, rad = lat * Math.PI / 180;
  const x = (lon + 180) / 360 * n;
  const y = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
  let quadros = "";
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const tx = Math.floor(x) + dx, ty = Math.floor(y) + dy;
      quadros += '<img src="https://tile.openstreetmap.org/' + zoom + "/" + tx + "/" + ty + '.png" alt="" referrerpolicy="strict-origin-when-cross-origin" ' +
        'style="left: calc(50% + ' + Math.round((tx - x) * 256) + "px); top: calc(50% + " + Math.round((ty - y) * 256) + 'px)">';
    }
  }
  return '<figure class="mini-mapa"><div class="mapa-area" role="img" aria-label="Mapa de onde fica ' + escapar(igreja.nome) + '">' +
    quadros + '<span class="marcador"></span></div><figcaption>Mapa: © OpenStreetMap</figcaption></figure>';
}

function mostrarIgreja() {
  const igreja = igrejaPorId(Number(seletor.value));
  let html = '<div class="ficha"><div class="ficha-info">';
  html += '<div class="ficha-titulo"><span class="fachada-mini">' + FACHADA + "</span><h2>" + escapar(igreja.nome) + "</h2></div>";
  html += '<p class="endereco">' + escapar(endereco(igreja)) + "</p>";
  html += '<p class="endereco">Paróquia ' + escapar(igreja.paroquia) + "</p>";
  // Falta informação de lugar: avisa que o site ainda está sendo feito
  if (igreja.incompleta || !igreja.ponto) {
    const falta = igreja.incompleta || (igreja.recado
      ? "Ainda falta saber o dia da missa e o local no mapa."
      : "Ainda falta o local desta igreja no mapa.");
    html += '<p class="em-construcao"><strong>Site em desenvolvimento.</strong> ' + escapar(falta) + " Ainda vamos arrumar isso." +
      // quem conhece o lugar pode ajudar pelo formulário (o mesmo do rodapé)
      (LINK_FORMULARIO.startsWith("https://")
        ? '<br><a class="botao-link" href="' + linkSeguro(LINK_FORMULARIO) + '" target="_blank" rel="noopener">Sabe a informação? Avise</a>'
        : "") + "</p>";
  }
  html += miniMapa(igreja);
  html += '<div class="botoes">';
  // Sem ponto confirmado, o link só pesquisaria pelo nome e poderia levar ao lugar errado
  if (igreja.ponto) {
    html += '<a class="botao-link" href="' + linkSeguro(igreja.mapa) + '">' + ICONE_MAPA + "Ver no mapa</a>";
  } else if (BAIRROS_NO_MAPA.includes(igreja.bairro)) {
    const busca = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(igreja.bairro + ", Nova Serrana MG");
    html += '<a class="botao-link" href="' + linkSeguro(busca) + '">' + ICONE_MAPA + "Ver o bairro no mapa</a>";
  }
  if (igreja.telefone) {
    html += '<a class="botao-link" href="tel:' + igreja.telefone.replace(/\D/g, "") + '">' + ICONE_FONE + escapar(igreja.telefone) + "</a>";
  }
  html += "</div>";

  if (igreja.situacao === "fechada") {
    html += '<p class="situacao-fechada">Fechada para reforma. Sem celebrações por enquanto.</p></div>';
  } else {
    html += '</div><div class="ficha-horarios">';
    // Uma parte para cada tipo: missas, confissões e adorações
    (MOSTRAR_EXTRAS ? ["Missa", "Confissão", "Adoração"] : ["Missa"]).forEach(tipo => {
      const doTipo = horarios.filter(h => h.igreja === igreja.id && h.tipo === tipo);
      html += '<div class="bloco-tipo"><h3 class="semana-titulo">' + PLURAL[tipo] + "</h3>";
      if (doTipo.length === 0 && tipo === "Missa" && igreja.recado) {
        html += '<p class="sem">' + escapar(igreja.recado) + "</p></div>";
        return;
      }
      if (doTipo.length === 0) {
        html += '<p class="sem">' + (horarios.some(h => h.tipo === tipo)
          ? "Sem " + SINGULAR_MINUSCULO[tipo] + " nesta igreja."
          : "Ainda não temos o horário. Pergunte na secretaria da paróquia.") + "</p></div>";
        return;
      }
      html += '<dl class="semana">';
      // Uma linha: o quando à esquerda (ex.: "Sexta" ou "1ª Sexta do mês") e os horários à direita
      const linha = (quando, lista) => {
        lista.sort((a, b) => emMinutos(a.hora) - emMinutos(b.hora));
        // Quem não é de toda semana ganha destaque, para ninguém ir no dia errado
        const doMesSo = lista.every(h => h.semanas || h.diaDoMes || h.dataIncerta);
        html += '<div class="semana-dia' + (doMesSo ? " nao-semanal" : "") + '"><dt>' + quando + "</dt><dd>";
        if (doMesSo) html += '<span class="selo-mes">Não é toda semana</span>';
        lista.forEach(h => {
          html += '<span class="linha-hora"><strong>' + horaBonita(h.hora) + "</strong>" + (h.obs ? (textoDaObs(h.obs).startsWith("<span") ? "" : " · ") + textoDaObs(h.obs) : "") + "</span>";
        });
        // Missa de data incerta: avisa para confirmar antes de ir
        if (lista.some(h => h.dataIncerta)) {
          html += '<span class="aviso-palavra"><strong>Não sabemos qual domingo</strong><span>É uma vez por mês, sem data fixa. Confirme com a paróquia antes de ir.</span></span>';
        }
        html += "</dd></div>";
      };
      for (let i = 0; i < 7; i++) {
        const dia = (hojeDia + i) % 7;
        const doDia = doTipo.filter(h => h.dia === dia);
        // Primeiro os de toda semana; depois, separados, os que são só em algumas semanas do mês
        const todaSemana = doDia.filter(h => !h.semanas && !h.dataIncerta);
        if (todaSemana.length) linha(NOMES_DIAS[dia], todaSemana);
        const incerta = doDia.filter(h => h.dataIncerta);
        if (incerta.length) linha("Um " + NOMES_DIAS[dia].toLowerCase() + "<small>por mês</small>", incerta);
        [...new Set(doDia.filter(h => h.semanas).map(textoSemanas))].forEach(semanas => {
          linha(semanas.replace(" do mês", "") + " " + NOMES_DIAS[dia] + "<small>do mês</small>",
            doDia.filter(h => h.semanas && textoSemanas(h) === semanas));
        });
      }
      // Horários num dia fixo do mês (ex.: todo dia 19)
      doTipo.filter(h => h.diaDoMes).forEach(h => linha("Dia " + Number(h.diaDoMes) + "<small>todo mês</small>", [h]));
      html += "</dl></div>";
    });
    html += "</div>";
  }
  html += "</div>";
  document.getElementById("ficha-igreja").innerHTML = html;
}
