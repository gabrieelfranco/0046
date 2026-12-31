// SÓ PRECISA MEXER AQUI.
const CARTAO = {
  nome: "Victória",
  autor: "code by Gabriel Rodrigues Franco", // rodapé da capa e última linha dos créditos ("" = não aparece)
  hora: "00h46",    // hora em que ela nasceu: o relógio da abertura conta até aqui
  lema: "Provehito in Altum", // disfarçado de marca de filme, impresso miudinho na faixa branca do envelope (vazio = não aparece)
  idade: ["31", "25"],             // "feliz 25 anos" embaixo do nome: o primeiro é riscado, o segundo vai por cima ([] = não aparece)
  // Bilhete escrito à mão, depois que ela viu todas as fotos e antes da pesquisa ("" = não aparece)
  mensagem: "Feliz aniversário, que esse ano tenha muita viagem, muito show bom (sem ninguém ficar molhando a plateia), muita festa e pouca gente te enchendo o saco... tá, eu tô enchendo o saco agora, mas tirando eu :)",
  assinatura: "",   // se quiser assinar, vai embaixo do bilhete

  // Papelzinho que sobe depois do bilhete (pesquisa: null = sem final nenhum)
  pesquisa: {
    atendente: "Tutter",
    foto: "tutter-recepcao.jpg",
    fotoNao: "tutter-sem-graca.jpg",
    fotoFeliz: "tutter-grito.jpg",
    pergunta: "e aí, gostou?",
    nao: [                                       // o Tutter fala, uma por toque em "não gostei"; no toque seguinte vem o final magoado
      ["ops, acho que você clicou na opção errada", "tutter-sem-graca.jpg"],
      ["não, o botão de gostei é o outro", "tutter-grito.jpg"],
    ],
    sim: "anotado!",
    agoraSim: "ah, agora sim!",                  // tocou em "gostei" depois de errar
    magoado: "tudo bem. o Tutter vai superar.",  // insistiu no "não gostei"
    carimbo: "APROVADO",
    carimboTriste: "MAGOADO",
  },

  // Créditos de filme, depois da pesquisa: [função, nome, foto (opcional)]
  creditos: [
    ["estrelando", "Victória"],
    ["dublê da Victória", "Krysten Ritter"],
    ["roteiro", "Tutter", "tutter-livro.jpg"],
    ["figurino", "Tutter também", "tutter-uvas.jpg"],
    ["segurança", "Tutter de novo", "tutter-armadura.jpg"],
    ["efeitos especiais", "um tijolo", "tutter-tijolo.jpg"],
    ["participação especial", "Max do Antigo Testamento"],
    ["bolo", "100% vegano"],
    ["autorização legal do Tutter", "pendente"],
    ["idade da Victória", "25 (confia)"],
  ],
  creditosFim: "nenhum rato azul foi ferido durante a produção deste cartão.",

  // Versão magoada: a mesma coisa, pra quem insistiu no "não gostei" (fotos em preto e branco, com adesivo triste)
  creditosTriste: [
    ["estrelando", "Victória, que não gostou"],
    ["dublê da Victória", "Krysten Ritter, mesmo assim"],
    ["roteiro", "Tutter, mesmo você não tendo gostado", "tutter-livro.jpg"],
    ["figurino", "Tutter, que caprichou tanto", "tutter-uvas.jpg"],
    ["segurança", "Tutter, de coração partido", "tutter-armadura.jpg"],
    ["efeitos especiais", "um tijolo, também magoado", "tutter-tijolo.jpg"],
    ["participação especial", "Max do Antigo Testamento"],
    ["bolo", "100% vegano, mesmo você não tendo gostado"],
    ["autorização legal do Tutter", "negada"],
    ["idade da Victória", "25 (ainda, por educação)"],
    ["reclamações recebidas", "1 (doeu)"],
  ],
  creditosFimTriste: "um rato azul foi ferido durante a produção deste cartão.",

  // Última tela: a velinha
  vela: {
    foto: "tutter-vela.jpg",
    antes: "faz um pedido e apaga a velinha",
    quase: "quase! mais forte",
    depois: "pedido encaminhado ao Tutter.",
    triste: {
      antes: "faz um pedido, mesmo não tendo gostado",
      quase: "nem a vela quer apagar",
      depois: "pedido encaminhado. o Tutter leu chorando.",
      botao: "tá bom, eu gostei",      // ela se arrepende: a cor volta e o adesivo cai
      perdao: "eu sabia.",
    },
  },
  recado: "",       // linha pequena embaixo do nome (vazio = não aparece)

  // Arquivos da pasta "fotos" (.jpg, .png ou .webp). As 3 primeiras espiam pra fora do envelope.
  //   nota:   escrita à mão embaixo da foto, aparece quando ela toca
  //   seta:   true desenha uma setinha apontando pra foto
  //   chapeu: adesivo de chapéu [posição x, posição y, rotação, tamanho]. x e y vão de 0 a 1: onde fica o topo da cabeça.
  //           Pra mais de um chapéu na mesma foto: [[...], [...]]
  //   brilhos: true solta brilhinhos em volta da pessoa quando a foto abre
  //   trocas: com a foto aberta, cada toque troca a imagem pela próxima da lista (toca fora pra fechar)
  //   verso:  aparece atrás, quando ela toca de novo e a foto vira
  fotos: [
    { arquivo: "tutter-abobora.jpg", nota: "Infelizmente, o Tutter participou da produção deste cartão.", chapeu: [.47, .07, -4, .27] },
    { arquivo: "tutter-pijama.jpg", nota: "O Tutter ficou responsável pela direção artística.", chapeu: [.42, .17, -14, .28] },
    { arquivo: "tutter-gravata.jpg", nota: "Produzido sem a autorização legal do Tutter.", chapeu: [.54, .15, 6, .27] },
    { arquivo: "krysten.jpg", nota: "te acho muito parecida com a Krysten Ritter", seta: true, chapeu: [.50, .10, 5, .30] },
    { arquivo: "bolo.jpg", nota: "bolo 100% vegano (pode comer tranquila)", chapeu: [.50, .22, -6, .24] },
    { arquivo: "desenho.jpg", nota: "olha esse desenho seu que eu achei, mds que coisa mais perfeita (o desenho também). quem será que fez??? WOW", chapeu: [[.915, .775, 4, .15], [.45, .105, 5, .23]] },
    { arquivo: "max.jpg", nota: 'Max do antigo testamento. diretamente da pasta "arquivos de extrema importância para deixar guardado"', brilhos: true, chapeu: [.33, .07, -8, .25] },
    { arquivo: "exploding-kittens.jpg", nota: "ainda não tenho o uno de gato pra te humilhar, mas toma aqui uns gatinhos", chapeu: [.8, .19, 12, .22], trocas: [
      { arquivo: "gato-headset.jpg", chapeu: [.44, .06, -5, .25] },
      { arquivo: "gato-ponta-cabeca.jpg", chapeu: [.58, .85, 128, .17] },
      { arquivo: "gato-copo.jpg" },   // esse já veio de chapéu
      { arquivo: "gato-trio.jpg", chapeu: [[.43, .1, 4, .16], [.17, .58, -8, .16], [.79, .6, 9, .15]] },
      { arquivo: "gato-notebook.jpg", chapeu: [.45, .15, -4, .18] },
      { arquivo: "gato-cha.jpg", chapeu: [.49, .15, 3, .16] },
      { arquivo: "gato-vidro.jpg", chapeu: [.33, .3, -14, .2] },
      { arquivo: "gato-bandana.jpg", chapeu: [.42, .08, 4, .24] },
      { arquivo: "gato-bocejo.jpg", chapeu: [.52, .13, 3, .24] },
      { arquivo: "gato-coberta.jpg", chapeu: [.38, .12, -5, .22] },
    ] },
  ],
};
