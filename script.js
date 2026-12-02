const produtos = [
  {
    nome: "Desenvolvimento de Sites",
    descricao: "Criação de sites modernos, rápidos e responsivos para destacar sua marca na internet.",
    preco: "R$ 2.500,00 a R$ 4.500,00",
    imagem: "imagens/desenvolvimento.jpg"
  },
  {
    nome: "Automação de Processos (IA)",
    descricao: "Conectamos ferramentas e criamos fluxos inteligentes para eliminar tarefas repetitivas.",
    preco: "R$ 1.200,00 a R$ 3.000,00",
    imagem: "imagens/automação.jpg"
  },
  {
    nome: "Suporte técnico e Gestão de TI",
    descricao: "Atendimento ágil e monitoramento preventivo para manter sua operação sem falhas.",
    preco: "R$ 180,00 (avulso) ou R$ 600,00/mês",
    imagem: "imagens/suporte.jpg"
  },
  {
    nome: "Cibersegurança",
    descricao: "Blindagem contra ataques, backups em nuvem e adequação às normas da LGPD.",
    preco: "R$ 1.500,00 a R$ 3.500,00",
    imagem: "imagens/ciber.jpg"
  },
  {
    nome: "Consultoria em Nuvem",
    descricao: "Migração e otimização de servidores em nuvem para reduzir custos e ganhar escalabilidade.",
    preco: "R$ 800,00 a R$ 2.000,00",
    imagem: "imagens/cloud.jpg"
  },
  {
    nome: "Análise de Dados",
    descricao: "Transformamos dados brutos em painéis visuais para decisões mais rápidas e seguras.",
    preco: "R$ 1.500,00 a R$ 3.500,00",
    imagem: "imagens/dados.jpg"
  }
];

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  // Elemento novo para a descrição
  const descricao = document.createElement("p");
  descricao.className = "descricao";
  descricao.textContent = produto.descricao;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco; // Como já está em texto, exibe direto

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert(produto.nome + "\n\n" + produto.descricao + "\n\nInvestimento: " + produto.preco);
  });

  // Inclui a 'descricao' entre o nome e o preço
  card.append(imagem, nome, descricao, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();