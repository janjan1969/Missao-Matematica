# Missão Matemática · Passo a passo para colocar no ar

Guia para o **Professor JanJan**. Leva cerca de **1 hora** na primeira vez. Você não precisa programar: é copiar, colar e clicar.

Ao final, você terá:

- um site próprio, por exemplo `https://seu-usuario.github.io/missao-matematica/`;
- alunos entrando com a **conta Google da escola** (só e-mails do domínio da escola);
- notas de cada aluno chegando sozinhas ao **Painel do professor**;
- gabarito protegido: a correção das questões do professor é feita no servidor;
- (opcional) geração de questões por IA, só para o professor.

---

## O que vai em cada lugar

| Peça | Plataforma | Público ou secreto? |
|---|---|---|
| Site (telas, desenhos, geradores de questões) | GitHub Pages | Público (sem problema) |
| Login "Entrar com Google" | Supabase Auth + Google Cloud | Protegido |
| Banco de dados (turmas, questões, notas) | Supabase | Protegido por regras (RLS) |
| Chave da IA (Claude) | Supabase Edge Function (segredo) | Secreto |

> Regra de ouro: **nunca** cole no GitHub a *Secret key* do Supabase (`sb_secret_...`) nem a chave da API do Claude (`sk-ant-...`). A *Publishable key* (`sb_publishable_...`) pode ficar no site: ela é pública por natureza.

## Conteúdo do pacote

```
missao-matematica/
├── docs/                     ← o site (o GitHub Pages publica esta pasta)
│   ├── index.html
│   ├── config.js             ← você preenche 3 valores (etapa 6)
│   ├── css/estilo.css
│   ├── js/app.js, catalogo.js, ilustracoes.js
│   └── img/ (foto e logo do Professor JanJan)
├── supabase/
│   ├── 01-esquema.sql        ← cria o banco (etapa 3)
│   ├── 02-configuracao.sql   ← domínio da escola e seu e-mail (etapa 3)
│   └── functions/gerar-questoes/index.ts   ← função da IA (etapa 8, opcional)
└── PASSO-A-PASSO.md          ← este guia
```

---

## Etapa 1 · Criar as contas (gratuitas)

1. **GitHub**: crie uma conta em github.com. Escolha um nome de usuário curto: ele vai aparecer no endereço do site.
2. **Supabase**: em supabase.com, clique em *Start your project* e entre com a conta do GitHub.
3. **Google Cloud**: em console.cloud.google.com, entre **com a sua conta Google da escola**. Isso permite deixar o login só para quem é da escola.

## Etapa 2 · Subir o código para o GitHub

1. No GitHub, clique em **New repository**.
   - Nome: `missao-matematica`
   - Visibilidade: **Public** (o GitHub Pages gratuito exige repositório público)
   - Clique em **Create repository**.
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Descompacte o arquivo `.zip` no seu computador. Arraste **o conteúdo** da pasta `missao-matematica`, ou seja, as pastas `docs`, `supabase` e este guia, para a área de upload.
4. Clique em **Commit changes**.

## Etapa 3 · Criar o banco no Supabase

1. No Supabase, clique em **New project**.
   - Nome: `missao-matematica`
   - Região: **South America (São Paulo)**
   - Crie uma senha forte para o banco e guarde-a.
2. Espere o projeto ficar pronto (1 a 2 minutos).
3. Abra o **SQL Editor** no menu da esquerda e clique em **New query**.
4. Abra o arquivo `supabase/01-esquema.sql`, copie **tudo**, cole no editor e clique em **Run**. Deve aparecer *Success*.
5. Abra uma nova query, cole o conteúdo de `supabase/02-configuracao.sql` e **troque os dois valores marcados com `<<<`**:
   - `escola.edu.br`: o domínio dos e-mails da sua escola, sem o @;
   - `professor.janjan@escola.edu.br`: o **seu** e-mail da escola, em letras minúsculas.
6. Clique em **Run**. Na parte de baixo da tela devem aparecer o domínio e o seu e-mail.

> Quer cadastrar outro professor? Rode de novo só a linha `insert into public.professores ...` com o e-mail dele.

## Etapa 4 · Criar o login Google (Google Cloud)

1. Em console.cloud.google.com, crie um projeto chamado `Missao Matematica`.
2. No menu, vá em **APIs e serviços → Tela de consentimento OAuth**. Em algumas contas esse menu se chama **Google Auth Platform**.
   - Nome do app: **Missão Matemática**. E-mail de suporte: o seu.
   - Público (*Audience*): escolha **Interno** se aparecer. Essa opção existe quando o projeto foi criado com a conta Google Workspace da escola, e ela já bloqueia contas de fora. Se só aparecer **Externo**, escolha Externo e depois clique em **Publicar app**.
3. Vá em **Credenciais** (ou *Clients*) → **Criar credenciais → ID do cliente OAuth**.
   - Tipo: **Aplicativo da Web**.
   - **Origens JavaScript autorizadas**: `https://SEU-USUARIO.github.io`
   - **URIs de redirecionamento autorizados**: `https://SEU-PROJETO.supabase.co/auth/v1/callback`
     - Para achar o endereço do seu projeto: no Supabase, *Project Settings → Data API*, ou o botão **Connect** no topo, campo *Project URL*.
4. Clique em **Criar** e copie o **ID do cliente** e a **Chave secreta do cliente**.

> Se a escola bloqueia apps de terceiros no Google Workspace, peça à equipe de TI para liberar o app "Missão Matemática". No Admin Console isso fica em *Segurança → Controles de API → Controle de acesso de apps*.

## Etapa 5 · Ligar o Google ao Supabase

1. No Supabase, vá em **Authentication → Sign In / Providers → Google**.
2. Ative o Google, cole o **Client ID** e o **Client Secret** da etapa 4 e clique em **Save**.
3. Ainda em Authentication, abra **URL Configuration**:
   - **Site URL**: `https://SEU-USUARIO.github.io/missao-matematica/`
   - **Redirect URLs**: adicione `https://SEU-USUARIO.github.io/missao-matematica/**`

## Etapa 6 · Preencher o `config.js`

1. No Supabase, copie:
   - a **Project URL**, por exemplo `https://abcdxyz.supabase.co`;
   - a **Publishable key**, que começa com `sb_publishable_`. Ela fica em *Project Settings → API Keys* ou no botão **Connect**.
2. No GitHub, abra `docs/config.js` e clique no lápis (**Edit**).
3. Troque os três valores:

```js
window.CONFIG = {
  SUPABASE_URL: 'https://abcdxyz.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_xxxxxxxxxxxx',
  DOMINIO_ESCOLA: 'escola.edu.br'
};
```

4. Clique em **Commit changes**.

## Etapa 7 · Publicar no GitHub Pages

1. No repositório, vá em **Settings → Pages**.
2. Em *Build and deployment*:
   - *Source*: **Deploy from a branch**;
   - *Branch*: **main**, pasta **/docs**;
   - clique em **Save**.
3. Espere de 1 a 3 minutos. O endereço aparece no topo da página, por exemplo `https://seu-usuario.github.io/missao-matematica/`.

**Teste agora:** abra o endereço, clique em **Entrar com Google da escola** e entre com o **seu** e-mail. O botão **Painel do professor** deve aparecer no topo.

## Etapa 8 · (Opcional) Ligar a IA para criar questões

Este recurso tem custo por uso, pago à Anthropic. Os alunos **não** usam a IA: só você, no Painel do professor.

1. Em console.anthropic.com, crie uma conta, adicione créditos e gere uma **API key**. Ela começa com `sk-ant-`.
2. No Supabase, abra **Edge Functions → Deploy a new function → Via Editor**.
   - Nome da função: **`gerar-questoes`** (exatamente assim).
   - Apague o exemplo, cole todo o conteúdo de `supabase/functions/gerar-questoes/index.ts` e clique em **Deploy**.
3. Em **Edge Functions → Secrets**, adicione:
   - `ANTHROPIC_API_KEY` = a sua chave `sk-ant-...`
   - (opcional) `MODELO_CLAUDE` = o modelo que quer usar. O padrão no código é `claude-sonnet-5-5`.
4. Teste: abra o Painel do professor → **Questões e desafios**, cole o conteúdo de uma aula e clique em **Gerar questões com IA**.

## Etapa 9 · Cadastrar as turmas do Classroom

1. No Google Classroom, abra a turma → aba **Notas** → ⚙ (Configurações) → **Baixar notas** → arquivo CSV. O arquivo traz o **e-mail de cada aluno**, que é o que liga o aluno à turma.
2. No app, abra **Painel do professor → Turmas (Classroom)**:
   - dê um nome à turma e escolha a série;
   - clique em **Abrir CSV do Classroom**, confira a lista de alunos e clique em **Salvar turma**.
3. Repita para as quatro turmas.

> Também dá para colar uma lista no formato `Nome; email@escola.edu.br`, um aluno por linha.

## Etapa 10 · Divulgar aos alunos

- No Classroom, publique o link do site como **Material** em cada turma.
- No primeiro acesso, o aluno entra com o Google da escola e escolhe o ano dele.
- Cada resposta fica gravada. Em **Painel do professor → Notas das turmas** você vê, por aluno:
  - se já entrou;
  - quantas questões fez;
  - o % de acertos, no geral e em cada habilidade;
  - o XP e a data da última atividade.

**Levar as notas para a sua planilha:** clique em **Baixar CSV para a planilha**. No Google Sheets, use *Arquivo → Importar*. No Excel, abra o arquivo direto: ele já usa ponto e vírgula e acentos corretos.

---

## Como funciona a avaliação

- **Questões do professor**, as do banco que você aprovou: o aluno **não recebe o gabarito**. O servidor corrige, grava a nota e devolve a resolução. É o que aparece como **"% questões do professor"** no painel e o que mais vale para avaliar.
- **Questões dos geradores**, para treino livre: são criadas no próprio navegador, com números novos a cada vez. Contam no "% geral" e no XP, mas, como a correção acontece no aparelho do aluno, use esse número como indicador de prática, não como nota de prova.

Para uma avaliação, cadastre antes as questões da habilidade no banco: elas sempre aparecem **primeiro** na missão.

## Problemas comuns

| O que aparece | O que fazer |
|---|---|
| "Configuração pendente: preencha o arquivo config.js" | Refaça a etapa 6. Confira se não ficou `SEU-PROJETO` ou `COLE-AQUI`. |
| "Esse e-mail não é da escola" | O aluno entrou com conta pessoal. Clique em Sair e entre com a conta @ da escola. Confira o domínio na etapa 3. |
| Google mostra "redirect_uri_mismatch" | O endereço `https://SEU-PROJETO.supabase.co/auth/v1/callback` não está exatamente igual na etapa 4. |
| Depois do login, volta para a tela de entrada | Confira a *Site URL* e as *Redirect URLs* da etapa 5. O endereço tem que ser o do GitHub Pages, com `/**` no final. |
| Não aparece o "Painel do professor" | O seu e-mail não está na tabela `professores`. Rode de novo a parte 2 do `02-configuracao.sql`, com o e-mail em minúsculas, e entre de novo. |
| Aluno aparece como "ainda não" entrou | Ele ainda não fez login, ou o e-mail da lista é diferente do e-mail com que ele entrou. |
| "A IA não respondeu" | Confira a etapa 8: nome da função `gerar-questoes`, segredo `ANTHROPIC_API_KEY` e créditos na conta da Anthropic. |
| Site antigo depois de mudar algo | O GitHub Pages leva até 3 minutos para atualizar. Recarregue com Ctrl+Shift+R. |

## Privacidade (LGPD)

- O banco guarda **nome, e-mail da escola e respostas** de cada aluno, no Supabase, em São Paulo.
- Cada aluno só vê os próprios dados. Só os e-mails cadastrados como professor veem as notas da turma.
- Comunique à coordenação e às famílias, como a escola já faz com o Google Classroom.
- Para apagar os dados de um aluno: no Supabase, *Authentication → Users*, encontre o e-mail e clique em **Delete user**. O perfil e as respostas dele são apagados juntos.

## Manutenção

- **Projetos gratuitos do Supabase podem ser pausados depois de um período sem uso.** Se o site parar de entrar, abra o painel do Supabase e clique em **Restore project**. Para uso diário da escola, considere o plano pago.
- Para mudar textos, cores ou questões geradas, edite os arquivos em `docs/` direto pelo GitHub (lápis → Commit). O site atualiza sozinho.
