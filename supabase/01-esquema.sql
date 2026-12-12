-- =====================================================================
-- Missão Matemática · Professor JanJan
-- Esquema completo do Supabase (PostgreSQL)
-- Rode este arquivo inteiro no SQL Editor do Supabase, UMA vez.
-- Depois rode 02-configuracao.sql (domínio da escola e e-mail do professor).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- 1. Configuração da escola e lista de professores
-- ---------------------------------------------------------------------
create table if not exists public.config (
  id       smallint primary key default 1 check (id = 1),
  dominio  text not null                     -- ex.: escola.edu.br (sem @)
);

create table if not exists public.professores (
  email text primary key check (email = lower(email))
);

-- ---------------------------------------------------------------------
-- 2. Perfis (um por pessoa que entra com Google)
-- ---------------------------------------------------------------------
create table if not exists public.perfis (
  user_id   uuid primary key references auth.users(id) on delete cascade,
  email     text not null,
  nome      text not null default '',
  ano       smallint check (ano between 6 and 9),
  papel     text not null default 'aluno' check (papel in ('aluno','professor')),
  xp        integer not null default 0,
  criado_em timestamptz not null default now()
);
create index if not exists perfis_email_idx on public.perfis (lower(email));

-- ---------------------------------------------------------------------
-- 3. Turmas (importadas do Google Classroom)
-- ---------------------------------------------------------------------
create table if not exists public.turmas (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null,
  ano            smallint not null check (ano between 6 and 9),
  link_classroom text check (link_classroom is null or link_classroom like 'https://classroom.google.com/%'),
  criado_em      timestamptz not null default now()
);

create table if not exists public.turma_alunos (
  turma_id uuid not null references public.turmas(id) on delete cascade,
  email    text not null check (email = lower(email)),
  nome     text not null,
  primary key (turma_id, email)
);
create index if not exists turma_alunos_email_idx on public.turma_alunos (email);

-- ---------------------------------------------------------------------
-- 4. Habilidades BNCC, conceitos e questões
-- ---------------------------------------------------------------------
create table if not exists public.bncc_skills (
  codigo_bncc      text primary key check (codigo_bncc ~ '^EF0[6-9]MA[0-9]{2}$'),
  ano              smallint not null check (ano between 6 and 9),
  unidade_tematica text not null check (unidade_tematica in
                     ('Números','Álgebra','Geometria','Grandezas e Medidas','Probabilidade e Estatística')),
  titulo           text not null,
  descricao        text not null
);

create table if not exists public.conceitos (
  id                 uuid primary key default gen_random_uuid(),
  codigo_bncc        text not null references public.bncc_skills(codigo_bncc) on delete cascade,
  titulo             text not null,
  explicacao_teorica text not null,
  formula_latex      text,
  exemplo_resolvido  text,
  origem             text not null default 'professor' check (origem in ('professor','ia')),
  criado_em          timestamptz not null default now()
);
create index if not exists conceitos_codigo_idx on public.conceitos (codigo_bncc);

create table if not exists public.questoes (
  id                   uuid primary key default gen_random_uuid(),
  codigo_bncc          text not null references public.bncc_skills(codigo_bncc) on delete cascade,
  tipo                 text not null check (tipo in ('multipla','numerica')),
  enunciado            text not null check (length(enunciado) between 5 and 2000),
  alternativas         jsonb,                    -- ["...", "...", "...", "..."]
  resposta_correta     text not null,            -- texto exato da alternativa OU número com ponto
  resolucao            jsonb not null default '[]'::jsonb,
  nivel                text not null default 'medio' check (nivel in ('facil','medio','dificil')),
  origem               text not null default 'manual' check (origem in ('manual','ia')),
  ativa                boolean not null default true,
  criado_em            timestamptz not null default now(),
  hash_enunciado       text generated always as (md5(lower(regexp_replace(enunciado, '\s+', ' ', 'g')))) stored,
  constraint questoes_mc_ok check (
    tipo <> 'multipla' or (
      jsonb_typeof(alternativas) = 'array'
      and jsonb_array_length(alternativas) = 4
      and alternativas ? resposta_correta)),
  constraint questoes_num_ok check (
    tipo <> 'numerica' or resposta_correta ~ '^-?[0-9]+(\.[0-9]+)?$'),
  constraint questoes_sem_repeticao unique (codigo_bncc, hash_enunciado)
);
create index if not exists questoes_codigo_idx on public.questoes (codigo_bncc) where ativa;

-- ---------------------------------------------------------------------
-- 5. Tentativas (cada resposta de cada aluno)
--    origem 'banco'  = questão do banco, corrigida no servidor (vale nota)
--    origem 'treino' = questão dos geradores automáticos (treino livre)
-- ---------------------------------------------------------------------
create table if not exists public.tentativas (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  questao_id    uuid references public.questoes(id) on delete set null,
  codigo_bncc   text not null references public.bncc_skills(codigo_bncc),
  origem        text not null check (origem in ('banco','treino')),
  sessao_id     uuid not null,
  acertou       boolean not null,
  resposta_dada text,
  xp_ganho      smallint not null default 0,
  criado_em     timestamptz not null default now()
);
create index if not exists tentativas_user_idx on public.tentativas (user_id, criado_em desc);
create index if not exists tentativas_sessao_idx on public.tentativas (user_id, sessao_id);

-- =====================================================================
-- Funções de apoio
-- =====================================================================
create or replace function public.is_professor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfis where user_id = auth.uid() and papel = 'professor');
$$;

-- Ao entrar pela primeira vez com Google: só aceita e-mail do domínio da escola
-- (ou um e-mail cadastrado em professores) e cria o perfil.
create or replace function public.ao_criar_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(coalesce(new.email, ''));
  v_dom   text;
  v_prof  boolean;
begin
  select dominio into v_dom from config where id = 1;
  v_prof := exists (select 1 from professores where email = v_email);
  if not v_prof and (v_dom is null or split_part(v_email, '@', 2) <> lower(v_dom)) then
    raise exception 'DOMINIO_NAO_PERMITIDO: use o e-mail da escola (@%)', coalesce(v_dom, '?');
  end if;
  insert into perfis (user_id, email, nome, papel)
  values (new.id, v_email,
          coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(v_email, '@', 1)),
          case when v_prof then 'professor' else 'aluno' end)
  on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users
  for each row execute function public.ao_criar_usuario();

-- Se um e-mail for incluído em professores depois do primeiro login, promove o perfil.
create or replace function public.ao_incluir_professor() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update perfis set papel = 'professor' where lower(email) = new.email;
  return new;
end $$;
drop trigger if exists ao_incluir_professor on public.professores;
create trigger ao_incluir_professor after insert on public.professores
  for each row execute function public.ao_incluir_professor();

-- Turma do aluno logado (pelo e-mail que veio da lista do Classroom)
create or replace function public.minha_turma()
returns table (turma_id uuid, nome text, ano smallint)
language sql stable security definer set search_path = public as $$
  select t.id, t.nome, t.ano
  from turma_alunos ta join turmas t on t.id = ta.turma_id
  join perfis p on p.user_id = auth.uid()
  where ta.email = lower(p.email)
  order by t.criado_em desc limit 1;
$$;

-- Até p_qtd questões do banco que o aluno ainda não respondeu, SEM o gabarito.
create or replace function public.proxima_lista(p_codigo text, p_qtd int default 10)
returns table (id uuid, tipo text, enunciado text, alternativas jsonb, nivel text)
language sql volatile security definer set search_path = public as $$
  select q.id, q.tipo, q.enunciado,
         case when q.tipo = 'multipla'
              then (select jsonb_agg(x order by random()) from jsonb_array_elements(q.alternativas) x)
         end,
         q.nivel
  from questoes q
  where q.codigo_bncc = p_codigo and q.ativa
    and auth.uid() is not null
    and not exists (select 1 from tentativas t where t.questao_id = q.id and t.user_id = auth.uid())
  order by random()
  limit least(greatest(p_qtd, 1), 10);
$$;

-- Corrige no servidor uma questão do banco, grava a tentativa e soma XP.
create or replace function public.corrigir(p_questao uuid, p_resposta text, p_sessao uuid, p_sequencia int default 0)
returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  q questoes%rowtype;
  v_ok boolean;
  v_num numeric;
  v_xp int := 0;
  v_ja boolean;
begin
  if auth.uid() is null then raise exception 'NAO_AUTENTICADO'; end if;
  select * into q from questoes where id = p_questao and ativa;
  if not found then raise exception 'QUESTAO_NAO_ENCONTRADA'; end if;

  if q.tipo = 'multipla' then
    v_ok := p_resposta = q.resposta_correta;
  else
    begin
      -- aceita "12,5" (vírgula decimal, com ou sem ponto de milhar) e "12.5"
      if position(',' in p_resposta) > 0 then
        v_num := replace(replace(trim(p_resposta), '.', ''), ',', '.')::numeric;
      else
        v_num := trim(p_resposta)::numeric;
      end if;
      v_ok := abs(v_num - q.resposta_correta::numeric) <= 0.011;
    exception when others then v_ok := false;
    end;
  end if;

  v_ja := exists (select 1 from tentativas where user_id = auth.uid() and questao_id = q.id);
  if v_ok and not v_ja then v_xp := 10 + case when p_sequencia >= 2 then 5 else 0 end; end if;

  insert into tentativas (user_id, questao_id, codigo_bncc, origem, sessao_id, acertou, resposta_dada, xp_ganho)
  values (auth.uid(), q.id, q.codigo_bncc, 'banco', p_sessao, v_ok, left(p_resposta, 80), v_xp);
  if v_xp > 0 then update perfis set xp = xp + v_xp where user_id = auth.uid(); end if;

  return jsonb_build_object('acertou', v_ok, 'resposta_correta', q.resposta_correta,
                            'resolucao', q.resolucao, 'xp', v_xp, 'tipo', q.tipo);
end $$;

-- Registra uma questão de treino (geradores automáticos). No máximo 10 por sessão.
create or replace function public.registrar_treino(p_codigo text, p_acertou boolean, p_sessao uuid, p_sequencia int default 0)
returns int
language plpgsql volatile security definer set search_path = public as $$
declare v_xp int := 0; v_n int;
begin
  if auth.uid() is null then raise exception 'NAO_AUTENTICADO'; end if;
  if not exists (select 1 from bncc_skills where codigo_bncc = p_codigo) then raise exception 'HABILIDADE_INVALIDA'; end if;
  select count(*) into v_n from tentativas where user_id = auth.uid() and sessao_id = p_sessao;
  if v_n >= 10 then return 0; end if;
  if p_acertou then v_xp := 10 + case when p_sequencia >= 2 then 5 else 0 end; end if;
  insert into tentativas (user_id, codigo_bncc, origem, sessao_id, acertou, xp_ganho)
  values (auth.uid(), p_codigo, 'treino', p_sessao, p_acertou, v_xp);
  if v_xp > 0 then update perfis set xp = xp + v_xp where user_id = auth.uid(); end if;
  return v_xp;
end $$;

-- Bônus de 30 XP ao gabaritar uma sessão de 10 questões (conferido no servidor).
create or replace function public.bonus_gabarito(p_sessao uuid)
returns int
language plpgsql volatile security definer set search_path = public as $$
declare v_n int; v_ok int;
begin
  select count(*), count(*) filter (where acertou) into v_n, v_ok
  from tentativas where user_id = auth.uid() and sessao_id = p_sessao;
  if v_n = 10 and v_ok = 10 and not exists (
       select 1 from tentativas where user_id = auth.uid() and sessao_id = p_sessao and xp_ganho = 30 and resposta_dada = 'BONUS') then
    insert into tentativas (user_id, codigo_bncc, origem, sessao_id, acertou, resposta_dada, xp_ganho)
    select auth.uid(), codigo_bncc, 'treino', p_sessao, true, 'BONUS', 30
    from tentativas where user_id = auth.uid() and sessao_id = p_sessao limit 1;
    update perfis set xp = xp + 30 where user_id = auth.uid();
    return 30;
  end if;
  return 0;
end $$;

-- Painel do professor: desempenho por aluno das turmas, por habilidade.
create or replace view public.desempenho_alunos
with (security_invoker = true) as
select t.id as turma_id, t.nome as turma, t.ano, ta.nome as aluno, ta.email,
       p.user_id, coalesce(p.xp, 0) as xp, tt.codigo_bncc,
       count(tt.id) filter (where tt.resposta_dada is distinct from 'BONUS') as tentativas,
       count(tt.id) filter (where tt.acertou and tt.resposta_dada is distinct from 'BONUS') as acertos,
       count(tt.id) filter (where tt.origem = 'banco') as tentativas_banco,
       count(tt.id) filter (where tt.origem = 'banco' and tt.acertou) as acertos_banco,
       max(tt.criado_em) as ultima
from turmas t
join turma_alunos ta on ta.turma_id = t.id
left join perfis p on lower(p.email) = ta.email
left join tentativas tt on tt.user_id = p.user_id
group by t.id, t.nome, t.ano, ta.nome, ta.email, p.user_id, p.xp, tt.codigo_bncc;

-- =====================================================================
-- Segurança: Row Level Security
-- =====================================================================
alter table public.config        enable row level security;
alter table public.professores   enable row level security;
alter table public.perfis        enable row level security;
alter table public.turmas        enable row level security;
alter table public.turma_alunos  enable row level security;
alter table public.bncc_skills   enable row level security;
alter table public.conceitos     enable row level security;
alter table public.questoes      enable row level security;
alter table public.tentativas    enable row level security;

drop policy if exists "config leitura" on public.config;
create policy "config leitura" on public.config for select to anon, authenticated using (true);

drop policy if exists "professores leitura" on public.professores;
create policy "professores leitura" on public.professores for select to authenticated using (is_professor());

drop policy if exists "perfil proprio ou professor" on public.perfis;
create policy "perfil proprio ou professor" on public.perfis for select to authenticated
  using (user_id = auth.uid() or is_professor());
drop policy if exists "perfil atualiza o proprio" on public.perfis;
create policy "perfil atualiza o proprio" on public.perfis for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
-- o aluno só pode mudar o próprio nome e ano (papel e XP ficam protegidos)
revoke update on public.perfis from authenticated, anon;
grant update (nome, ano) on public.perfis to authenticated;

drop policy if exists "turmas professor" on public.turmas;
create policy "turmas professor" on public.turmas for all to authenticated
  using (is_professor()) with check (is_professor());
drop policy if exists "turma_alunos professor" on public.turma_alunos;
create policy "turma_alunos professor" on public.turma_alunos for all to authenticated
  using (is_professor()) with check (is_professor());

drop policy if exists "habilidades leitura" on public.bncc_skills;
create policy "habilidades leitura" on public.bncc_skills for select to authenticated using (true);
drop policy if exists "habilidades professor" on public.bncc_skills;
create policy "habilidades professor" on public.bncc_skills for all to authenticated
  using (is_professor()) with check (is_professor());

drop policy if exists "conceitos leitura" on public.conceitos;
create policy "conceitos leitura" on public.conceitos for select to authenticated using (true);
drop policy if exists "conceitos professor" on public.conceitos;
create policy "conceitos professor" on public.conceitos for all to authenticated
  using (is_professor()) with check (is_professor());

-- Questões: alunos NÃO leem a tabela (o gabarito fica protegido). Eles usam proxima_lista() e corrigir().
drop policy if exists "questoes professor" on public.questoes;
create policy "questoes professor" on public.questoes for all to authenticated
  using (is_professor()) with check (is_professor());

-- Tentativas: cada aluno lê só as suas; o professor lê todas. Gravação só pelas funções acima.
drop policy if exists "tentativas leitura" on public.tentativas;
create policy "tentativas leitura" on public.tentativas for select to authenticated
  using (user_id = auth.uid() or is_professor());
revoke insert, update, delete on public.tentativas from authenticated, anon;

-- Funções: só usuários logados executam
revoke execute on function public.proxima_lista(text, int)               from public, anon;
revoke execute on function public.corrigir(uuid, text, uuid, int)         from public, anon;
revoke execute on function public.registrar_treino(text, boolean, uuid, int) from public, anon;
revoke execute on function public.bonus_gabarito(uuid)                    from public, anon;
revoke execute on function public.minha_turma()                           from public, anon;
grant execute on function public.proxima_lista(text, int)               to authenticated;
grant execute on function public.corrigir(uuid, text, uuid, int)         to authenticated;
grant execute on function public.registrar_treino(text, boolean, uuid, int) to authenticated;
grant execute on function public.bonus_gabarito(uuid)                    to authenticated;
grant execute on function public.minha_turma()                           to authenticated;
grant execute on function public.is_professor()                          to authenticated;

-- =====================================================================
-- Carga das 20 habilidades usadas no app
-- =====================================================================
insert into public.bncc_skills (codigo_bncc, ano, unidade_tematica, titulo, descricao) values
('EF06MA05',6,'Números','Múltiplos, divisores e números primos','Classificar números naturais em primos e compostos, estabelecer relações entre números, expressas pelos termos “é múltiplo de”, “é divisor de”, “é fator de”, e estabelecer, por meio de investigações, critérios de divisibilidade por 2, 3, 4, 5, 6, 8, 9, 10, 100 e 1000.'),
('EF06MA14',6,'Álgebra','Propriedades da igualdade','Reconhecer que a relação de igualdade matemática não se altera ao adicionar, subtrair, multiplicar ou dividir os seus dois membros por um mesmo número e utilizar essa noção para determinar valores desconhecidos na resolução de problemas.'),
('EF06MA19',6,'Geometria','Classificação de triângulos','Identificar características dos triângulos e classificá-los em relação às medidas dos lados e dos ângulos.'),
('EF06MA24',6,'Grandezas e Medidas','Área, volume e conversões','Resolver e elaborar problemas que envolvam as grandezas comprimento, massa, tempo, temperatura, área (triângulos e retângulos), capacidade e volume (sólidos formados por blocos retangulares), sem uso de fórmulas, inseridos, sempre que possível, em contextos oriundos de situações reais e/ou relacionadas às outras áreas do conhecimento.'),
('EF06MA30',6,'Probabilidade e Estatística','Probabilidade de um evento','Calcular a probabilidade de um evento aleatório, expressando-a por número racional (forma fracionária, decimal e percentual) e comparar esse número com a probabilidade obtida por meio de experimentos sucessivos.'),
('EF07MA04',7,'Números','Operações com números inteiros','Resolver e elaborar problemas que envolvam operações com números inteiros.'),
('EF07MA18',7,'Álgebra','Equações do 1º grau','Resolver e elaborar problemas que possam ser representados por equações polinomiais de 1º grau, redutíveis à forma ax + b = c, fazendo uso das propriedades da igualdade.'),
('EF07MA24',7,'Geometria','Triângulos: existência e soma dos ângulos','Construir triângulos, usando régua e compasso, reconhecer a condição de existência do triângulo quanto à medida dos lados e verificar que a soma das medidas dos ângulos internos de um triângulo é 180°.'),
('EF07MA32',7,'Grandezas e Medidas','Área de figuras compostas','Resolver e elaborar problemas de cálculo de medida de área de figuras planas que podem ser decompostas por quadrados, retângulos e/ou triângulos, utilizando a equivalência entre áreas.'),
('EF07MA35',7,'Probabilidade e Estatística','Média e amplitude','Compreender, em contextos significativos, o significado de média estatística como indicador da tendência de uma pesquisa, calcular seu valor e relacioná-lo, intuitivamente, com a amplitude do conjunto de dados.'),
('EF08MA04',8,'Números','Porcentagem','Resolver e elaborar problemas, envolvendo cálculo de porcentagens, incluindo o uso de tecnologias digitais.'),
('EF08MA08',8,'Álgebra','Sistemas de equações do 1º grau','Resolver e elaborar problemas relacionados ao seu contexto próximo, que possam ser representados por sistemas de equações de 1º grau com duas incógnitas e interpretá-los, utilizando, inclusive, o plano cartesiano como recurso.'),
('EF08MA17',8,'Geometria','Mediatriz e bissetriz','Aplicar os conceitos de mediatriz e bissetriz como lugares geométricos na resolução de problemas.'),
('EF08MA19',8,'Grandezas e Medidas','Áreas de quadriláteros, triângulos e círculos','Resolver e elaborar problemas que envolvam medidas de área de figuras geométricas, utilizando expressões de cálculo de área (quadriláteros, triângulos e círculos), em situações como determinar medida de terrenos.'),
('EF08MA22',8,'Probabilidade e Estatística','Espaço amostral e princípio multiplicativo','Calcular a probabilidade de eventos, com base na construção do espaço amostral, utilizando o princípio multiplicativo, e reconhecer que a soma das probabilidades de todos os elementos do espaço amostral é igual a 1.'),
('EF09MA03',9,'Números','Potências e radicais com números reais','Efetuar cálculos com números reais, inclusive potências com expoentes fracionários.'),
('EF09MA09',9,'Álgebra','Produtos notáveis e fatoração','Compreender os processos de fatoração de expressões algébricas, com base em suas relações com os produtos notáveis, para resolver e elaborar problemas que possam ser representados por equações polinomiais do 2º grau.'),
('EF09MA14',9,'Geometria','Teorema de Pitágoras e Tales','Resolver e elaborar problemas de aplicação do teorema de Pitágoras ou das relações de proporcionalidade envolvendo retas paralelas cortadas por secantes.'),
('EF09MA19',9,'Grandezas e Medidas','Volume de prismas e cilindros','Resolver e elaborar problemas que envolvam medidas de volumes de prismas e de cilindros retos, inclusive com uso de expressões de cálculo, em situações cotidianas.'),
('EF09MA20',9,'Probabilidade e Estatística','Eventos independentes e dependentes','Reconhecer, em experimentos aleatórios, eventos independentes e dependentes e calcular a probabilidade de sua ocorrência, nos dois casos.')
on conflict (codigo_bncc) do update set titulo = excluded.titulo, descricao = excluded.descricao;
