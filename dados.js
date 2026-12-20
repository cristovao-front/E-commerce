/**
 * ============================================================
 *  DADOS DO SITE — DANIELA GARCIA COSMÉTICOS
 * ============================================================
 *  Este é o ficheiro principal para editar o seu site!
 *  Também pode usar o painel de administração reservado
 *  para gerar e substituir este ficheiro.
 *
 *  Dicas rápidas:
 *  - Mantenha as aspas ("...") e vírgulas (,) no sítio.
 *  - Para colocar preço em kwanzas: escreva apenas o número,
 *    ex.: preco: 25000   (o site mostra "25.000 Kz").
 *  - Para mostrar "Sob consulta": escreva preco: null
 *  - Para marcar como esgotado: disponivel: false
 *  - Guarde as novas imagens dentro da pasta "assets/".
 * ============================================================
 */

window.SITE_DATA = {
  // ---------- INFORMAÇÕES DA LOJA ----------
  loja: {
    nome: "Daniela Garcia Cosméticos",
    nomeCurto: "Daniela Garcia",
    monograma: "DG",
    faixaTopo: "Beleza, cuidado e bons aromas para o seu dia a dia · Luanda, Viana (Estalagem)",
    banner: "assets/identidade-daniela-garcia.png",
    bannerAlt: "Daniela Garcia Cosméticos — Cosméticos de Alta Qualidade, Perfumes e Aromatizadores",
    heroEtiqueta: "Catálogo Oficial",
    heroTitulo: "Cuide de si com elegância e bons aromas",
    heroSubtitulo: "Descubra a nossa seleção de perfumes e cuidados faciais. Escolha o seu favorito e faça a sua encomenda diretamente pelo WhatsApp.",
    textoBotaoCatalogo: "Explorar catálogo",
    textoBotaoWhatsappHero: "Encomendar pelo WhatsApp",
    tituloCatalogo: "Catálogo de Produtos",
    subtituloCatalogo: "Clique numa fotografia para ampliar ou carregue no botão para encomendar ou consultar disponibilidade.",
    tituloPassos: "Como fazer a sua encomenda",
    subtituloPassos: "Em apenas três passos combina o seu pedido diretamente connosco.",
    tituloContactos: "Fale connosco",
    textoContactos: "Para encomendas, preços de perfumes ou recomendações personalizadas, entre em contacto diretamente com a Daniela Garcia Cosméticos.",
    localizacao: "Luanda, Viana, Estalagem",
    // Telefone apenas com números e indicativo do país (ex.: 244 para Angola)
    whatsappNumero: "244955702262",
    whatsappExibicao: "+244 955 70 2262",
    telefoneLink: "+244955702262",
    instagramUsuario: "@DanielaGarcia",
    instagramUrl: "https://www.instagram.com/DanielaGarcia/",
    moeda: "Kz",
    mensagemGeralWhatsapp: "Olá, Daniela! Vim pelo site e gostaria de mais informações sobre os produtos.",
    copyrightNome: "Daniela Garcia Cosméticos"
  },

  // ---------- CORES DO SITE (opcional — deixe em branco para usar o padrão) ----------
  cores: {
    destaqueDourado: "#a57a43",
    fundoCreme: "#fffaf7",
    rosaSuave: "#f8eaed",
    botaoWhatsapp: "#1e874f"
  },

  // ---------- DESTAQUES LOGO ABAIXO DO BANNER ----------
  destaques: [
    {
      icone: "brilho",
      titulo: "Perfumes & Skincare",
      subtitulo: "Seleção escolhida com carinho"
    },
    {
      icone: "mensagem",
      titulo: "Atendimento direto",
      subtitulo: "Encomendas rápidas pelo WhatsApp"
    },
    {
      icone: "mapa",
      titulo: "Luanda, Angola",
      subtitulo: "Viana, Estalagem"
    }
  ],

  // ---------- CATEGORIAS DOS FILTROS ----------
  // Pode adicionar mais categorias aqui, por exemplo:
  // { id: "aromatizadores", nome: "Aromatizadores" }
  categorias: [
    { id: "perfumes", nome: "Perfumes" },
    { id: "cuidados", nome: "Cuidados de Rosto" }
  ],

  // ---------- PASSOS "COMO ENCOMENDAR" ----------
  passos: [
    {
      titulo: "Escolha o produto",
      descricao: "Navegue entre os perfumes e cuidados faciais e selecione os seus favoritos."
    },
    {
      titulo: "Fale no WhatsApp",
      descricao: "Carregue no botão do produto — a mensagem já segue preenchida para si."
    },
    {
      titulo: "Confirme a entrega",
      descricao: "Confirmamos preço, disponibilidade e ponto de entrega em Luanda, Viana."
    }
  ],

  // ---------- LISTA DE PRODUTOS ----------
  // Campos de cada produto:
  //   id:         identificador único (sem espaços nem acentos)
  //   categoria:  deve coincidir com um "id" de "categorias" acima
  //   nome:       nome do produto
  //   marca:      marca (ex.: "Afnan", "Porán")
  //   detalhe:    tamanho ou tipo (ex.: "Eau de Parfum 100 ml", "100 g")
  //   descricao:  texto curto do cartão
  //   preco:      número em kwanzas (ex.: 14000) ou null para "Sob consulta"
  //   imagem:     caminho da imagem dentro da pasta assets/
  //   ajusteFoto: "cover" (preenche), "top" (alinha ao topo) ou "contain" (mostra inteira)
  //   disponivel: true (em stock) ou false (mostra "Esgotado")
  //   etiqueta:   texto opcional extra no topo direito (ex.: "Novidade", "Promoção" ou "")
  produtos: [
    {
      id: "afnan-9pm-rebel",
      categoria: "perfumes",
      nome: "9 PM Rebel",
      marca: "Afnan",
      detalhe: "Eau de Parfum 100 ml",
      descricao: "Frasco vermelho marcante com caixa oficial. Consulte o preço e a disponibilidade diretamente com a Daniela.",
      preco: null,
      imagem: "assets/afnan-9pm-rebel.jpg",
      ajusteFoto: "cover",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "afnan-9pm",
      categoria: "perfumes",
      nome: "9 PM",
      marca: "Afnan",
      detalhe: "Eau de Parfum 100 ml",
      descricao: "Clássico Eau de Parfum em embalagem preta elegante. Fale connosco para confirmar preço e stock atual.",
      preco: null,
      imagem: "assets/afnan-9pm.jpg",
      ajusteFoto: "cover",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "azzaro-the-most-wanted",
      categoria: "perfumes",
      nome: "The Most Wanted",
      marca: "Azzaro",
      detalhe: "EDP Intense 100 ml",
      descricao: "Eau de Parfum Intense em frasco preto icónico. Envie mensagem no WhatsApp para saber valor e entrega.",
      preco: null,
      imagem: "assets/azzaro-the-most-wanted.jpg",
      ajusteFoto: "cover",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "lattafa-ana-abiyedh",
      categoria: "perfumes",
      nome: "Ana Abiyedh",
      marca: "Lattafa",
      detalhe: "Eau de Parfum",
      descricao: "Versão I Am White da perfumaria Lattafa. Entre em contacto pelo WhatsApp para consultar preço e disponibilidade.",
      preco: null,
      imagem: "assets/lattafa-ana-abiyedh.jpg",
      ajusteFoto: "top",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "armaf-odyssey-eau-de-montagne",
      categoria: "perfumes",
      nome: "Odyssey Eau de Montagne",
      marca: "Armaf",
      detalhe: "Mountain Edition",
      descricao: "Edição especial Odyssey em frasco branco e dourado. Consulte o preço e confirme disponibilidade pelo WhatsApp.",
      preco: null,
      imagem: "assets/armaf-odyssey-eau-de-montagne.jpg",
      ajusteFoto: "cover",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "kit-rosa-mosqueta",
      categoria: "cuidados",
      nome: "Kit Rosa Mosqueta",
      marca: "Porán",
      detalhe: "Kit (2 × 100 g)",
      descricao: "Inclui esfoliante facial e sabonete facial hidratante desodorante (100 g cada) para limpeza, frescor e maciez da pele.",
      preco: 14000,
      imagem: "assets/kit-rosa-mosqueta.jpg",
      ajusteFoto: "contain",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "gel-facial-vitamina-c",
      categoria: "cuidados",
      nome: "Gel Facial Vitamina C",
      marca: "Derma Chem",
      detalhe: "100 g",
      descricao: "Para todos os tipos de pele. Ajuda na renovação da pele, deixando o rosto mais suave, hidratado, uniforme e iluminado.",
      preco: 8000,
      imagem: "assets/gel-facial-vitamina-c.jpg",
      ajusteFoto: "contain",
      disponivel: true,
      etiqueta: ""
    },
    {
      id: "esfoliante-rosa-mosqueta",
      categoria: "cuidados",
      nome: "Esfoliante Facial Rosa Mosqueta",
      marca: "Porán",
      detalhe: "100 g",
      descricao: "Promove esfoliação intensiva, remove impurezas e células mortas, estimulando a renovação e deixando a pele uniforme e macia.",
      preco: 7500,
      imagem: "assets/esfoliante-rosa-mosqueta.jpg",
      ajusteFoto: "contain",
      disponivel: true,
      etiqueta: ""
    }
  ]
};
