/* EnsinoMeu IA: configurações do site.
   Mude aqui preços, contatos e links sem mexer no resto do código.
   A chave abaixo é PUBLICÁVEL (pode ficar no site); nunca coloque aqui uma chave secreta. */
window.EMIA = Object.freeze({
  supabaseUrl: 'https://gaisjjofxogxoahrgsnw.supabase.co',
  supabaseKey: 'sb_publishable_pTjotn0U4nyP9F2SNV8SIg_IjYRDQlN',

  // Contatos (deixe vazio o que ainda não existe; o site esconde o botão)
  whatsapp: '',              // só números com DDD, ex.: '5585999999999'
  email: 'professorsrcarlos@gmail.com',
  instagram: '',             // ex.: 'ensinomeu.ia'

  // Pagamento: link de checkout da Hotmart para o plano Estudante (vazio = pagamento pelo WhatsApp/Pix)
  linkPagamento: '',

  precos: {
    estudanteMensal: 'R$ 29,90/mês',
    estudanteAnual: 'R$ 249/ano',
    turma: 'R$ 97',
    turmaPiloto: 'R$ 77 na turma piloto',
    escola: 'R$ 15 por aluno/mês'
  },

  cidade: 'Beberibe (CE)'
});
