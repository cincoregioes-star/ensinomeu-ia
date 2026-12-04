# EnsinoMeu IA

Escola de inteligência artificial do Instituto EnsinoMeu (Beberibe, CE).
Site estático (GitHub Pages) com login, progresso e certificados no Supabase (projeto `ensinomeu-ia`).

## Páginas
- `index.html`: página inicial, diagnóstico, trilhas, turmas presenciais, planos
- `curso.html?c=ia-do-zero`: página do curso
- `aula.html`: lições, missões e quizzes
- `entrar.html`: login e cadastro (com autorização do responsável para menores)
- `painel.html`: painel do aluno e do responsável, plano e certificado
- `certificado.html`: validação e impressão do certificado
- `admin.html`: administração (alunos, liberar acesso pago, inscrições, turmas, escolas, certificados, logos)

## Onde mudar as coisas
- Preços, WhatsApp, e-mail e link de pagamento: `js/config.js`
- Conteúdo do curso: `dados/ia-do-zero.json` (gerado da apostila "IA do Zero" do Instituto EnsinoMeu)
- Catálogo: `dados/catalogo.json`
- Logos oficiais: `assets/marca/`

## Administradores
E-mails na tabela `admins` do Supabase. Para incluir alguém, adicione o e-mail nessa tabela.
