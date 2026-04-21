# Career Match API

API em Node.js para ajudar uma pessoa a descobrir qual carreira combina mais com o seu perfil e gerar um plano inicial de evolucao.

## Estrutura do projeto

```text
src/
  app.js
  index.js
  server.js
  config/
    env.js
  controllers/
    careerController.js
  data/
    careerCatalog.js
    experienceProfiles.js
  routes/
    careerRoutes.js
  services/
    careerService.js
  utils/
    http.js
    text.js
  validators/
    profileValidator.js
```

## Como executar

```bash
npm start
```

A API sobe por padrao na porta `3000`.

## Swagger

Depois de iniciar a API, abra:

- [http://localhost:3000/docs](http://localhost:3000/docs)

O JSON da especificacao fica em:

- [http://localhost:3000/docs/swagger.json](http://localhost:3000/docs/swagger.json)

## Rotas

### `GET /health`

Retorna o status da API.

### `POST /api/career-match`

Analisa o perfil da pessoa e recomenda a carreira com maior compatibilidade.

Exemplo de corpo:

```json
{
  "name": "Nicoli",
  "currentRole": "Estudante",
  "experienceLevel": "iniciante",
  "skills": ["HTML", "CSS", "comunicacao"],
  "interests": ["design", "interfaces", "usuarios"],
  "preferences": ["criativo", "colaborativo", "visual"],
  "goals": ["trabalhar com produtos digitais"],
  "weeklyHours": 8
}
```

### `POST /api/roadmap`

Usa a mesma analise do perfil, mas devolve em formato de plano de evolucao.

## Resposta

A resposta de `POST /api/career-match` inclui:

- resumo do perfil
- carreira recomendada
- pontuacao de compatibilidade
- justificativas da recomendacao
- segunda melhor alternativa
- plano de acao inicial
- projetos e recursos sugeridos
