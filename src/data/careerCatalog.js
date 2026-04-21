const careerCatalog = {
  "frontend developer": {
    aliases: ["frontend", "front-end", "ui developer", "desenvolvedor frontend"],
    description: "Cria interfaces digitais modernas, acessiveis e focadas na experiencia do usuario.",
    idealFor: [
      "pessoas criativas",
      "quem gosta de interfaces",
      "quem aprecia feedback visual rapido"
    ],
    requiredSkills: ["JavaScript", "TypeScript", "React", "CSS", "Acessibilidade"],
    interests: ["design", "ux", "interfaces", "criatividade", "web"],
    workStyle: ["criativo", "colaborativo", "visual"],
    projects: [
      "Construir uma landing page responsiva com animacoes e acessibilidade",
      "Criar um dashboard com filtros, graficos e estados de carregamento",
      "Montar um design system simples com componentes reutilizaveis"
    ],
    resources: [
      "MDN Web Docs",
      "Documentacao oficial do React",
      "Cursos praticos de HTML, CSS e JavaScript"
    ]
  },
  "backend developer": {
    aliases: ["backend", "back-end", "api developer", "desenvolvedor backend"],
    description: "Desenvolve APIs, regras de negocio, integracoes e arquitetura de sistemas.",
    idealFor: [
      "quem gosta de logica",
      "pessoas organizadas",
      "quem prefere resolver problemas estruturais"
    ],
    requiredSkills: ["Node.js", "APIs REST", "Banco de dados", "Autenticacao", "Testes"],
    interests: ["logica", "sistemas", "arquitetura", "integracao", "automacao"],
    workStyle: ["analitico", "estruturado", "investigativo"],
    projects: [
      "Criar uma API com autenticacao e controle de acesso",
      "Modelar um banco relacional e expor relatorios",
      "Implementar logs, validacoes e testes automatizados em um servico"
    ],
    resources: [
      "Documentacao oficial do Node.js",
      "Materiais de SQL e modelagem de dados",
      "Guias de boas praticas para APIs REST"
    ]
  },
  "data analyst": {
    aliases: ["dados", "data", "analista de dados", "data analyst"],
    description: "Analisa dados para gerar insights, indicadores e apoio a decisoes.",
    idealFor: [
      "quem gosta de investigar padroes",
      "pessoas curiosas",
      "quem gosta de transformar numeros em historias"
    ],
    requiredSkills: ["SQL", "Python", "Visualizacao de dados", "Estatistica", "Storytelling"],
    interests: ["dados", "negocio", "analise", "metricas", "pesquisa"],
    workStyle: ["analitico", "investigativo", "orientado a evidencias"],
    projects: [
      "Analisar uma base publica e gerar um relatorio de insights",
      "Criar um dashboard com indicadores de negocio",
      "Montar um estudo com hipoteses, metricas e recomendacoes"
    ],
    resources: [
      "Documentacao do pandas",
      "Cursos de SQL para analise de dados",
      "Materiais sobre Power BI ou Tableau"
    ]
  },
  "product manager": {
    aliases: ["produto", "pm", "product manager", "gerente de produto"],
    description: "Conecta negocio, tecnologia e usuario para priorizar e evoluir produtos.",
    idealFor: [
      "quem gosta de liderar sem depender de hierarquia",
      "pessoas comunicativas",
      "quem une visao estrategica e empatia"
    ],
    requiredSkills: ["Comunicacao", "Discovery", "Metricas", "Priorizacao", "Visao de negocio"],
    interests: ["produto", "usuarios", "estrategia", "negocio", "inovacao"],
    workStyle: ["colaborativo", "estrategico", "comunicativo"],
    projects: [
      "Documentar um problema real de usuario e propor uma solucao",
      "Definir metricas de sucesso para uma funcionalidade",
      "Criar um roadmap trimestral com justificativa de prioridades"
    ],
    resources: [
      "Livros sobre product discovery",
      "Estudos de caso de produto",
      "Materiais sobre metricas e estrategia"
    ]
  },
  "ux designer": {
    aliases: ["ux", "ux designer", "designer de experiencia", "product designer"],
    description: "Pesquisa, desenha e valida experiencias digitais centradas nas pessoas usuarias.",
    idealFor: [
      "quem gosta de empatia e observacao",
      "pessoas criativas",
      "quem curte testar e melhorar experiencias"
    ],
    requiredSkills: ["Pesquisa com usuarios", "Wireframes", "Prototipacao", "Usabilidade", "Design visual"],
    interests: ["design", "usuarios", "pesquisa", "interfaces", "criatividade"],
    workStyle: ["criativo", "empatico", "colaborativo"],
    projects: [
      "Redesenhar o fluxo de cadastro de um app real",
      "Criar um prototipo navegavel no Figma com testes de usabilidade",
      "Montar um estudo de caso com problema, processo e solucao"
    ],
    resources: [
      "Materiais de UX Research",
      "Cursos de Figma e prototipacao",
      "Guias de usabilidade e acessibilidade"
    ]
  }
};

module.exports = {
  careerCatalog
};
