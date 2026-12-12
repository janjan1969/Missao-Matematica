-- =====================================================================
-- Missão Matemática · configuração da SUA escola
-- Troque os dois valores marcados com  <<<  e rode no SQL Editor.
-- Pode rodar de novo sempre que quiser mudar algo.
-- =====================================================================

-- 1) Domínio dos e-mails da escola, SEM o @  (ex.: escola.edu.br)
insert into public.config (id, dominio) values (1, 'escola.edu.br')          -- <<< troque aqui
on conflict (id) do update set dominio = excluded.dominio;

-- 2) E-mail(s) do(s) professor(es) que podem abrir o Painel do professor
--    (escreva em letras minúsculas; pode repetir a linha para outros professores)
insert into public.professores (email) values ('professor.janjan@escola.edu.br')   -- <<< troque aqui
on conflict (email) do nothing;

-- Conferir:
select * from public.config;
select * from public.professores;
