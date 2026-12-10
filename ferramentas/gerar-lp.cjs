// Gera a landing page do Ciclo: uma página só (lp/index.html) com as duas línguas dentro.
// A língua é escolhida pelo botão do topo, por ?lang=pt / ?lang=br no endereço, ou pelo idioma do aparelho.
// lp/pt/index.html só redireciona para lp/?lang=pt (endereço antigo).
// Uso: node ferramentas/gerar-lp.cjs
// Para mudar um texto, edite o bloco TEXTOS abaixo e rode de novo.
const fs = require('fs');
const path = require('path');

const SITE = 'https://brunaribeirosocialmedia-glitch.github.io/ciclo/';

const TEXTOS = {
  br: {
    chave: 'br', lang: 'pt-BR', outraChave: 'pt', outraNome: 'Português (Portugal)', estaNome: 'Português (Brasil)',
    titulo: 'Ciclo · Treino que acompanha o ciclo menstrual',
    descricao: 'App de treino em casa que se adapta à fase do seu ciclo menstrual, à sua energia e ao seu objetivo. Com ideias de alimentação, sono e cuidados com a pele.',
    entrar: 'Entrar',
    selo: 'Treino · alimentação · sono · pele',
    h1: ['Treino que acompanha o ', 'seu ciclo', '.'],
    sub: 'O Ciclo monta o treino do dia de acordo com a fase em que você está, como você se sente e o que treinou nos últimos dias. Sem academia, sem culpa, no seu ritmo.',
    cta: 'Criar minha conta',
    ctaNota: 'Grátis para começar. Funciona no celular, sem baixar nada na loja.',
    verComo: 'Ver como funciona',
    tela: { fase: 'Fase folicular', dia: 'Dia 9 do ciclo', energia: 'Energia subindo', treino: 'Treino de hoje', treinoNome: 'Força · pernas e glúteos', treinoInfo: '28 min · em casa', lua: 'Bora mexer o corpo? Hoje o treino é dos bons.', fases: ['Menstrual', 'Folicular', 'Ovulatória', 'Lútea'] },
    comoTitulo: 'Como funciona',
    comoSub: 'Três passos, e o resto o app faz por você.',
    passos: [
      ['Conte sobre você', 'Objetivo, rotina, o que você não come e as datas do seu ciclo. Leva uns dois minutos.'],
      ['Receba o treino do dia', 'Todo dia o app monta um treino para a sua fase. Marcou dor ou cansaço? Ele pega mais leve.'],
      ['Acompanhe no seu ritmo', 'Marque o que fez, veja sua evolução e deixe a Lua te lembrar do que importa.'],
    ],
    fasesTitulo: 'Cada fase pede um treino diferente',
    fasesSub: 'Sua energia muda ao longo do mês. O plano muda junto.',
    fases: [
      ['Menstrual', 'Movimento leve, mobilidade e descanso sem culpa.'],
      ['Folicular', 'Energia subindo: bom momento para treinos de força.'],
      ['Ovulatória', 'Dias de mais disposição para treinos intensos.'],
      ['Lútea', 'Ritmo moderado e mais atenção à recuperação.'],
    ],
    recursosTitulo: 'Tudo em um lugar só',
    recursos: [
      ['Treino do dia', 'Gerado todo dia para a sua fase, seu objetivo e como você está. Para fazer em casa, com o que você já tem.'],
      ['Volta gradual', 'Ficou um tempo parada? O modo retomada começa pelo básico e sobe a carga aos poucos.'],
      ['Alimentação', 'Ideias de refeições para cada fase, já sem os alimentos que você não gosta.'],
      ['Sono e pele', 'Pequenos cuidados sugeridos para cada momento do mês.'],
      ['Sua evolução', 'Medidas, peso e treinos feitos em um histórico simples de acompanhar.'],
      ['A Lua', 'A mascote que lembra da água, do treino e da hora de dormir. Só se você quiser.'],
    ],
    depoTitulo: 'O que elas dizem',
    depoAviso: 'Espaço reservado: os depoimentos reais das primeiras usuárias entram aqui.',
    precoTitulo: 'Planos',
    precoSub: 'Comece de graça. Assine quando fizer sentido para você.',
    planos: [
      { nome: 'Gratuito', preco: '0 €', linha: 'Para conhecer o Ciclo', itens: ['Acompanhamento do ciclo e das 4 fases', 'Treino do dia adaptado à fase, à dor e ao humor', 'Registro de dor e humor', 'Dicas de sono e pele', 'Registro do peso', '1 aviso por dia: o lembrete do treino, de manhã'], botao: 'Começar grátis' },
      { inclui: true, titulo: 'O Premium inclui', itens: ['Tudo do plano gratuito', 'Gerar outros treinos, modo retomada e dias de corda', 'Cardápio do dia com 3 opções, filtrado pelos seus gostos', 'Alimentos-chave e nutrientes de cada fase', 'Progresso completo: medidas, metas, gráfico e histórico de treinos', 'Todos os avisos da Lua: água, comida, treino e hora de dormir'] },
      { nome: 'Mensal', preco: '8 €', periodo: '/mês', linha: 'Premium, renovado todo mês', itens: ['Tudo do Premium', 'Cancele quando quiser'], botao: 'Quero o Premium' },
      { nome: 'Trimestral', preco: '20 €', periodo: 'a cada 3 meses', linha: 'Sai por 6,67 € por mês', selo: 'Economize 4 €', itens: ['Tudo do Premium', 'Cancele quando quiser'], botao: 'Quero o Premium' },
      { nome: 'Anual', preco: '75 €', periodo: '/ano', linha: 'Sai por 6,25 € por mês', selo: 'Economize 21 €', itens: ['Tudo do Premium', 'Cancele quando quiser'], botao: 'Quero o Premium', destaque: true },
    ],
    precoNota: 'Preços em euros, com IVA incluído. Pagamento seguro e cancelamento a qualquer momento. Assinaturas abrem em breve.',
    faqTitulo: 'Perguntas frequentes',
    faq: [
      ['Preciso de academia ou equipamento?', 'Não. Os treinos são montados pra fazer em casa, com o peso do corpo. Se você tiver equipamento, ótimo, mas não é necessário. Também dá pra incluir corda de pular, se gostar.'],
      ['Meu ciclo é irregular. Funciona para mim?', 'Funciona. Você informa o início e a duração do seu ciclo, e o Ciclo calcula as fases a partir disso. Se a duração mudar de um mês pro outro, é só atualizar. O app se adapta ao seu ritmo, não o contrário.'],
      ['Como as recomendações são feitas?', 'O app considera a fase do seu ciclo, o seu objetivo (emagrecimento, definição ou hipertrofia), o seu nível de dor no dia, e o que você já treinou nos dias anteriores. Com isso, monta um treino e um cardápio que fazem sentido pra como o seu corpo está funcionando naquele momento.'],
      ['O Ciclo substitui médica, nutricionista ou personal?', 'Não. O Ciclo é uma ferramenta de bem-estar que organiza treino, alimentação e autocuidado de acordo com o seu ciclo. Ele não diagnostica, não prescreve e não substitui acompanhamento profissional. Se você já tem profissionais, ele complementa. Se não tem, ele te dá uma estrutura inteligente pra começar.'],
      ['O que acontece com os meus dados?', 'Seus dados ficam salvos na sua conta e só você tem acesso. Não vendemos, não compartilhamos e não usamos seus dados pra publicidade. Você pode exportar tudo ou excluir sua conta a qualquer momento.'],
      ['Funciona no iPhone e no Android?', 'Funciona nos dois. O Ciclo é um app web: você acessa pelo navegador, adiciona à tela inicial do celular, e ele funciona como qualquer app, com ícone e tudo. Não precisa baixar pela App Store nem pela Play Store.'],
    ],
    finalTitulo: 'Seu corpo muda ao longo do mês. Seu treino também pode.',
    rodape: {
      aviso: 'O Ciclo é uma ferramenta de bem-estar. Não é um dispositivo médico, não faz diagnóstico, não trata nem previne doenças e não deve ser usado como método contraceptivo. Não substitui a orientação de profissionais de saúde.',
      privacidade: 'Política de Privacidade', termos: 'Termos de Uso', direitos: 'Todos os direitos reservados.',
    },
  },
  pt: {
    chave: 'pt', lang: 'pt-PT', outraChave: 'br', outraNome: 'Português (Brasil)', estaNome: 'Português (Portugal)',
    titulo: 'Ciclo · Treino que acompanha o ciclo menstrual',
    descricao: 'App de treino em casa que se adapta à fase do teu ciclo menstrual, à tua energia e ao teu objetivo. Com ideias de alimentação, sono e cuidados com a pele.',
    entrar: 'Iniciar sessão',
    selo: 'Treino · alimentação · sono · pele',
    h1: ['Treino que acompanha o ', 'teu ciclo', '.'],
    sub: 'O Ciclo prepara o treino do dia de acordo com a fase em que estás, como te sentes e o que treinaste nos últimos dias. Sem ginásio, sem culpa, ao teu ritmo.',
    cta: 'Criar a minha conta',
    ctaNota: 'Grátis para começar. Funciona no telemóvel, sem instalar nada da loja.',
    verComo: 'Ver como funciona',
    tela: { fase: 'Fase folicular', dia: 'Dia 9 do ciclo', energia: 'Energia a subir', treino: 'Treino de hoje', treinoNome: 'Força · pernas e glúteos', treinoInfo: '28 min · em casa', lua: 'Vamos mexer o corpo? Hoje o treino é dos bons.', fases: ['Menstrual', 'Folicular', 'Ovulatória', 'Lútea'] },
    comoTitulo: 'Como funciona',
    comoSub: 'Três passos, e o resto a app faz por ti.',
    passos: [
      ['Conta-nos sobre ti', 'Objetivo, rotina, o que não comes e as datas do teu ciclo. Demora uns dois minutos.'],
      ['Recebe o treino do dia', 'Todos os dias a app prepara um treino para a tua fase. Marcaste dor ou cansaço? Ela alivia a carga.'],
      ['Acompanha ao teu ritmo', 'Regista o que fizeste, vê a tua evolução e deixa a Lua lembrar-te do que importa.'],
    ],
    fasesTitulo: 'Cada fase pede um treino diferente',
    fasesSub: 'A tua energia muda ao longo do mês. O plano muda contigo.',
    fases: [
      ['Menstrual', 'Movimento leve, mobilidade e descanso sem culpa.'],
      ['Folicular', 'Energia a subir: bom momento para treinos de força.'],
      ['Ovulatória', 'Dias de mais disposição para treinos intensos.'],
      ['Lútea', 'Ritmo moderado e mais atenção à recuperação.'],
    ],
    recursosTitulo: 'Tudo num só lugar',
    recursos: [
      ['Treino do dia', 'Preparado todos os dias para a tua fase, o teu objetivo e como estás. Para fazer em casa, com o que já tens.'],
      ['Regresso gradual', 'Estiveste parada algum tempo? O modo de regresso começa pelo básico e aumenta a carga aos poucos.'],
      ['Alimentação', 'Ideias de refeições para cada fase, já sem os alimentos de que não gostas.'],
      ['Sono e pele', 'Pequenos cuidados sugeridos para cada momento do mês.'],
      ['A tua evolução', 'Medidas, peso e treinos feitos num histórico simples de acompanhar.'],
      ['A Lua', 'A mascote que te lembra da água, do treino e da hora de dormir. Só se quiseres.'],
    ],
    depoTitulo: 'O que elas dizem',
    depoAviso: 'Espaço reservado: os testemunhos reais das primeiras utilizadoras entram aqui.',
    precoTitulo: 'Planos',
    precoSub: 'Começa gratuitamente. Subscreve quando fizer sentido para ti.',
    planos: [
      { nome: 'Gratuito', preco: '0 €', linha: 'Para conhecer o Ciclo', itens: ['Acompanhamento do ciclo e das 4 fases', 'Treino do dia adaptado à fase, à dor e ao humor', 'Registo de dor e humor', 'Dicas de sono e pele', 'Registo do peso', '1 aviso por dia: o lembrete do treino, de manhã'], botao: 'Começar grátis' },
      { inclui: true, titulo: 'O Premium inclui', itens: ['Tudo do plano gratuito', 'Gerar outros treinos, modo regresso e dias de corda', 'Refeições do dia com 3 opções, filtradas pelos teus gostos', 'Alimentos-chave e nutrientes de cada fase', 'Progresso completo: medidas, metas, gráfico e histórico de treinos', 'Todos os avisos da Lua: água, comida, treino e hora de dormir'] },
      { nome: 'Mensal', preco: '8 €', periodo: '/mês', linha: 'Premium, renovado todos os meses', itens: ['Tudo do Premium', 'Cancelas quando quiseres'], botao: 'Quero o Premium' },
      { nome: 'Trimestral', preco: '20 €', periodo: 'a cada 3 meses', linha: 'Fica a 6,67 € por mês', selo: 'Poupa 4 €', itens: ['Tudo do Premium', 'Cancelas quando quiseres'], botao: 'Quero o Premium' },
      { nome: 'Anual', preco: '75 €', periodo: '/ano', linha: 'Fica a 6,25 € por mês', selo: 'Poupa 21 €', itens: ['Tudo do Premium', 'Cancelas quando quiseres'], botao: 'Quero o Premium', destaque: true },
    ],
    precoNota: 'Preços em euros, com IVA incluído. Pagamento seguro e cancelamento a qualquer momento. As subscrições abrem em breve.',
    faqTitulo: 'Perguntas frequentes',
    faq: [
      ['Preciso de ginásio ou de equipamento?', 'Não. Os treinos são pensados para fazer em casa, com o peso do corpo. Se tiveres equipamento, ótimo, mas não é necessário. Também dá para incluir saltar à corda, se gostares.'],
      ['O meu ciclo é irregular. Funciona para mim?', 'Funciona. Indicas o início e a duração do teu ciclo, e o Ciclo calcula as fases a partir daí. Se a duração mudar de um mês para o outro, basta atualizar. A app adapta-se ao teu ritmo, não o contrário.'],
      ['Como são feitas as recomendações?', 'A app tem em conta a fase do teu ciclo, o teu objetivo (emagrecimento, definição ou hipertrofia), o teu nível de dor no dia e o que já treinaste nos dias anteriores. Com isso, prepara um treino e um plano de refeições que fazem sentido para a forma como o teu corpo está a funcionar naquele momento.'],
      ['O Ciclo substitui médica, nutricionista ou personal trainer?', 'Não. O Ciclo é uma ferramenta de bem-estar que organiza treino, alimentação e autocuidado de acordo com o teu ciclo. Não diagnostica, não prescreve e não substitui o acompanhamento profissional. Se já tens profissionais, complementa. Se não tens, dá-te uma estrutura inteligente para começar.'],
      ['O que acontece aos meus dados?', 'Os teus dados ficam guardados na tua conta e só tu tens acesso. Não vendemos, não partilhamos e não usamos os teus dados para publicidade. Podes exportar tudo ou eliminar a tua conta a qualquer momento.'],
      ['Funciona em iPhone e Android?', 'Funciona nos dois. O Ciclo é uma app web: acedes pelo navegador, adicionas ao ecrã principal do telemóvel e funciona como qualquer app, com ícone e tudo. Não precisas de descarregar da App Store nem da Play Store.'],
    ],
    finalTitulo: 'O teu corpo muda ao longo do mês. O teu treino também pode.',
    rodape: {
      aviso: 'O Ciclo é uma ferramenta de bem-estar. Não é um dispositivo médico, não faz diagnóstico, não trata nem previne doenças e não deve ser usado como método contracetivo. Não substitui a orientação de profissionais de saúde.',
      privacidade: 'Política de Privacidade', termos: 'Termos de Utilização', direitos: 'Todos os direitos reservados.',
    },
  },
};

// Depoimentos ficam escondidos até existirem depoimentos reais de usuárias. Troque para true quando houver.
const MOSTRAR_DEPOIMENTOS = false;

const CORES_FASE = ['#f87171', '#34d399', '#fbbf24', '#c084fc'];
const ICONES = [
  '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  '<path d="M4 18c4 0 5-3 8-6s4-6 8-6M15 6h5v5"/>',
  '<path d="M12 21c-4.4 0-8-3-8-7 0-3 2-5 4-5 0-3 2-6 4-6s4 3 4 6c2 0 4 2 4 5 0 4-3.6 7-8 7zM12 21v-9"/>',
  '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '<path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16zM10 21h4"/>',
];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const CSS = `
:root{--bg:#0f0f13;--sup:#17171f;--sup2:#1e1e29;--borda:#2a2a39;--texto:#f1f0f5;--suave:#a3a1b5;--lilas:#c084fc;--indigo:#818cf8;--serifa:Baskerville,"Hoefler Text","Iowan Old Style",Georgia,"Noto Serif",serif}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--texto);line-height:1.6;font-size:16px;overflow-x:hidden}
a{color:inherit}
.c{width:100%;max-width:1080px;margin:0 auto;padding:0 22px}
.luz{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(90vw 60vh at 85% -10%,rgba(192,132,252,.22),transparent 65%),radial-gradient(80vw 50vh at -10% 30%,rgba(129,140,248,.16),transparent 65%)}
header.topo{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;max-width:1080px;margin:0 auto}
.marca{font-size:22px;font-weight:800;letter-spacing:-.02em;text-decoration:none}
.marca span{color:var(--lilas)}
.topo nav{display:flex;align-items:center;gap:14px;font-size:14px}
.topo nav a{text-decoration:none;color:var(--suave)}
.topo nav a.entrar{color:var(--texto);border:1px solid var(--borda);padding:8px 16px;border-radius:99px}
.heroi{position:relative;padding:36px 22px 56px}
.selo{display:inline-block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--lilas);border:1px solid rgba(192,132,252,.35);border-radius:99px;padding:6px 14px;margin-bottom:22px}
h1,h2{font-family:var(--serifa);font-weight:400;letter-spacing:-.015em;line-height:1.12}
h1{font-size:clamp(40px,11vw,68px);margin-bottom:20px}
h1 em,h2 em{font-style:italic;color:var(--lilas)}
h2{font-size:clamp(30px,7.5vw,44px);margin-bottom:12px}
.sub{color:var(--suave);font-size:17px;max-width:34em}
.acoes{display:flex;flex-direction:column;gap:12px;margin-top:28px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 28px;border-radius:99px;font-weight:700;font-size:16px;text-decoration:none;background:linear-gradient(135deg,var(--lilas),var(--indigo));color:#14101f;box-shadow:0 14px 34px -14px rgba(192,132,252,.8);transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.fantasma{background:none;color:var(--texto);border:1px solid var(--borda);box-shadow:none}
.nota{font-size:13px;color:var(--suave);margin-top:14px}
.heroi-grade{display:grid;gap:44px;align-items:center}
.aparelho{justify-self:center;width:min(290px,78vw);border-radius:38px;padding:12px;background:linear-gradient(160deg,#2b2b3b,#15151d);border:1px solid #34344a;box-shadow:0 40px 80px -30px rgba(129,140,248,.55),0 0 0 1px rgba(255,255,255,.04) inset}
.tela{border-radius:28px;background:var(--bg);padding:20px 16px 18px;display:flex;flex-direction:column;gap:14px}
.tela-topo{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:17px}
.tela-topo span span{color:var(--lilas)}
.tela-topo small{font-weight:500;font-size:11px;color:var(--suave)}
.anel{width:150px;height:150px;margin:4px auto;border-radius:50%;background:conic-gradient(#f87171 0 18%,#34d399 18% 46%,#fbbf24 46% 57%,#c084fc 57% 100%);display:grid;place-items:center;position:relative}
.anel::before{content:"";position:absolute;inset:11px;border-radius:50%;background:var(--bg)}
.anel::after{content:"";position:absolute;width:15px;height:15px;border-radius:50%;background:#fff;border:3px solid #34d399;top:26px;right:9px}
.anel div{position:relative;text-align:center;line-height:1.3}
.anel b{display:block;font-size:15px;color:#34d399}
.anel small{font-size:11px;color:var(--suave)}
.cartaozinho{background:var(--sup);border:1px solid var(--borda);border-radius:16px;padding:13px 14px}
.cartaozinho small{display:block;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--lilas);margin-bottom:3px}
.cartaozinho b{display:block;font-size:14px}
.cartaozinho span{font-size:12px;color:var(--suave)}
.fala{display:flex;gap:10px;align-items:center;font-size:12px;color:var(--suave)}
.fala i{flex:none;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e9d5ff,#c084fc 70%);box-shadow:0 0 18px rgba(192,132,252,.6)}
section{padding:60px 0}
.cab{margin-bottom:30px}
.cab p{color:var(--suave)}
.passos{display:grid;gap:14px;counter-reset:p}
.passo{background:var(--sup);border:1px solid var(--borda);border-radius:20px;padding:24px 22px}
.passo::before{counter-increment:p;content:"0" counter(p);font-family:var(--serifa);font-style:italic;font-size:30px;color:var(--lilas);display:block;margin-bottom:8px}
.passo h3,.recurso h3{font-size:17px;margin-bottom:6px}
.passo p,.recurso p,.fase p{color:var(--suave);font-size:15px}
.fases{display:grid;gap:12px}
.fase{border-radius:18px;padding:18px 20px;background:var(--sup);border:1px solid var(--borda);border-left:3px solid var(--cor)}
.fase h3{font-size:16px;color:var(--cor);margin-bottom:4px}
.recursos{display:grid;gap:14px}
.recurso{background:linear-gradient(160deg,var(--sup2),var(--sup));border:1px solid var(--borda);border-radius:20px;padding:22px}
.recurso svg{width:26px;height:26px;stroke:var(--lilas);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin-bottom:12px}
.depo{border:1px dashed #44445a;border-radius:20px;padding:26px 22px;color:var(--suave);text-align:center;font-size:15px}
.planos{display:grid;gap:16px}
.plano{background:var(--sup);border:1px solid var(--borda);border-radius:24px;padding:28px 24px;display:flex;flex-direction:column;gap:6px}
.plano.destaque{border-color:rgba(192,132,252,.6);background:linear-gradient(170deg,rgba(192,132,252,.12),var(--sup) 60%)}
.plano h3{font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:var(--lilas)}
.plano .preco{font-family:var(--serifa);font-size:40px;line-height:1.1}
.plano .preco small{font-family:inherit;font-size:15px;color:var(--suave);margin-left:6px}
.plano-topo{display:flex;align-items:center;justify-content:space-between;gap:10px}
.selo{font-size:12px;font-weight:700;color:#1a1a24;background:var(--lilas);border-radius:999px;padding:4px 10px;white-space:nowrap}
.plano .linha{color:var(--suave);font-size:14px}
.plano ul{list-style:none;margin:14px 0 20px;display:grid;gap:8px;font-size:15px;color:var(--suave)}
.plano li::before{content:"✓";color:var(--lilas);margin-right:10px}
.plano .btn{margin-top:auto}
.inclui{grid-column:1/-1;border:1px dashed rgba(192,132,252,.45);border-radius:24px;padding:22px 24px}
.inclui h3{font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:var(--lilas);margin-bottom:10px}
.inclui ul{list-style:none;display:grid;gap:8px;font-size:15px;color:var(--suave)}
.inclui li::before{content:"✦";color:var(--lilas);margin-right:10px}
details{border-bottom:1px solid var(--borda)}
summary{cursor:pointer;list-style:none;padding:18px 34px 18px 0;font-weight:600;position:relative}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";position:absolute;right:4px;top:14px;font-size:22px;color:var(--lilas);font-weight:400}
details[open] summary::after{content:"–"}
details p{color:var(--suave);padding:0 0 20px;font-size:15px}
.final{text-align:center;position:relative}
.final .btn{margin-top:26px}
footer{border-top:1px solid var(--borda);padding:34px 0 46px;font-size:13px;color:var(--suave)}
footer .links{display:flex;flex-wrap:wrap;gap:8px 20px;margin:16px 0}
footer p{max-width:60em}
@media(min-width:720px){
  .acoes{flex-direction:row}
  .passos,.recursos{grid-template-columns:repeat(3,1fr)}
  .fases{grid-template-columns:repeat(4,1fr)}
  .planos{grid-template-columns:repeat(2,1fr);max-width:760px}
  section{padding:84px 0}
}
@media(min-width:900px){.heroi-grade{grid-template-columns:1.15fr .85fr}.heroi{padding:64px 22px 90px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn{transition:none}}
`.trim();

function corpo(t) {
  const emLinks = true;
  return `<div class="idioma i-${t.chave}" lang="${t.lang}">
<div style="position:relative">
  <div class="luz"></div>
  <header class="topo">
    <a class="marca" href="./" aria-label="Ciclo">Ci<span>clo</span></a>
    <nav>
      <a href="?lang=${t.outraChave}" data-idioma="${t.outraChave}" title="${esc(t.outraNome)}">${t.lang === 'pt-BR' ? 'PT-PT' : 'PT-BR'}</a>
      <a class="entrar" href="../">${esc(t.entrar)}</a>
    </nav>
  </header>
  <main>
  <div class="c heroi heroi-grade">
    <div>
      <span class="selo">${esc(t.selo)}</span>
      <h1>${esc(t.h1[0])}<em>${esc(t.h1[1])}</em>${esc(t.h1[2])}</h1>
      <p class="sub">${esc(t.sub)}</p>
      <div class="acoes">
        <a class="btn" href="../" data-evento="cta-topo">${esc(t.cta)}</a>
        <a class="btn fantasma" href="#como-${t.chave}">${esc(t.verComo)}</a>
      </div>
      <p class="nota">${esc(t.ctaNota)}</p>
    </div>
    <div class="aparelho" aria-hidden="true">
      <div class="tela">
        <div class="tela-topo"><span>Ci<span>clo</span></span><small>${esc(t.tela.dia)}</small></div>
        <div class="anel"><div><b>${esc(t.tela.fase)}</b><small>${esc(t.tela.energia)}</small></div></div>
        <div class="cartaozinho"><small>${esc(t.tela.treino)}</small><b>${esc(t.tela.treinoNome)}</b><span>${esc(t.tela.treinoInfo)}</span></div>
        <div class="fala"><i></i><span>${esc(t.tela.lua)}</span></div>
      </div>
    </div>
  </div>
</div>

<section id="como-${t.chave}"><div class="c">
  <div class="cab"><h2>${esc(t.comoTitulo)}</h2><p>${esc(t.comoSub)}</p></div>
  <div class="passos">${t.passos.map(([a, b]) => `<div class="passo"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
</div></section>

<section><div class="c">
  <div class="cab"><h2>${esc(t.fasesTitulo)}</h2><p>${esc(t.fasesSub)}</p></div>
  <div class="fases">${t.fases.map(([a, b], i) => `<div class="fase" style="--cor:${CORES_FASE[i]}"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
</div></section>

<section><div class="c">
  <div class="cab"><h2>${esc(t.recursosTitulo)}</h2></div>
  <div class="recursos">${t.recursos.map(([a, b], i) => `<div class="recurso"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[i]}</svg><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
</div></section>

${MOSTRAR_DEPOIMENTOS ? `<section><div class="c">
  <div class="cab"><h2>${esc(t.depoTitulo)}</h2></div>
  <div class="depo">${esc(t.depoAviso)}</div>
</div></section>` : ''}

<section id="planos-${t.chave}"><div class="c">
  <div class="cab"><h2>${esc(t.precoTitulo)}</h2><p>${esc(t.precoSub)}</p></div>
  <div class="planos">${t.planos.map((p) => p.inclui ? `<div class="inclui"><h3>${esc(p.titulo)}</h3><ul>${p.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>` : `<div class="plano${p.destaque ? ' destaque' : ''}"><div class="plano-topo"><h3>${esc(p.nome)}</h3>${p.selo ? `<span class="selo">${esc(p.selo)}</span>` : ""}</div><div class="preco">${esc(p.preco)}${p.periodo ? `<small>${esc(p.periodo)}</small>` : ""}</div><div class="linha">${esc(p.linha)}</div><ul>${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul><a class="btn${p.destaque ? '' : ' fantasma'}" href="../" data-evento="cta-plano">${esc(p.botao)}</a></div>`).join('')}</div>
  <p class="nota">${esc(t.precoNota)}</p>
</div></section>

<section><div class="c">
  <div class="cab"><h2>${esc(t.faqTitulo)}</h2></div>
  ${t.faq.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('\n  ')}
</div></section>

<section class="final"><div class="c">
  <h2>${esc(t.finalTitulo)}</h2>
  <a class="btn" href="../" data-evento="cta-final">${esc(t.cta)}</a>
</div></section>
</main>

<footer><div class="c">
  <a class="marca" href="./">Ci<span>clo</span></a>
  <div class="links">
    ${emLinks ? `<a href="../privacidade/">${esc(t.rodape.privacidade)}</a><a href="../termos/">${esc(t.rodape.termos)}</a>` : `<span>${esc(t.rodape.privacidade)}</span><span>${esc(t.rodape.termos)}</span>`}
    <a href="?lang=${t.outraChave}" data-idioma="${t.outraChave}">${esc(t.outraNome)}</a>
  </div>
  <p>${esc(t.rodape.aviso)}</p>
  <p style="margin-top:12px">© ${new Date().getFullYear()} Ciclo. ${esc(t.rodape.direitos)}</p>
</div></footer>
</div>`;
}

// Escolhe a língua antes de desenhar a página (sem piscar). Guarda só a escolha, no próprio aparelho.
const SCRIPT_IDIOMA = `(function(){
  var META=__META__;
  function ler(){try{return localStorage.getItem('ciclo_lp_idioma')}catch(e){return null}}
  var q=(location.search.match(/[?&]lang=(pt|br)/)||[])[1];
  var l=q||ler()||(/^pt-(pt|ao|mz|cv|gw|st|tl)/i.test(navigator.language||'')?'pt':'br');
  function aplicar(l){var d=document.documentElement;d.setAttribute('data-idioma',l);d.lang=META[l].lang;document.title=META[l].titulo;
    var m=document.querySelector('meta[name=description]');if(m)m.content=META[l].descricao;}
  aplicar(l);
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-idioma]');if(!a)return;e.preventDefault();
    var n=a.getAttribute('data-idioma');aplicar(n);try{localStorage.setItem('ciclo_lp_idioma',n)}catch(e){}
    history.replaceState(null,'','?lang='+n);window.scrollTo(0,0);});
})();`;

function pagina() {
  const t = TEXTOS.br; // sem JavaScript (e para buscadores) a página abre em PT-BR
  const url = SITE + 'lp/';
  const meta = {}; for (const [k, x] of Object.entries(TEXTOS)) meta[k] = { lang: x.lang, titulo: x.titulo, descricao: x.descricao };
  return `<!DOCTYPE html>
<html lang="pt-BR" data-idioma="br">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(t.titulo)}</title>
<meta name="description" content="${esc(t.descricao)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${esc(t.titulo)}" />
<meta property="og:description" content="${esc(t.descricao)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}icons/icone-512.png" />
<meta name="twitter:card" content="summary" />
<meta name="theme-color" content="#0f0f13" />
<link rel="icon" href="../icons/icone-192.png" />
<link rel="apple-touch-icon" href="../icons/icone-180.png" />
<style>${CSS}
html[data-idioma="pt"] .i-br,html:not([data-idioma="pt"]) .i-pt{display:none}</style>
<script>${SCRIPT_IDIOMA.replace('__META__', () => JSON.stringify(meta))}</script>
</head>
<body>
${Object.values(TEXTOS).map(corpo).join('')}
</body>
</html>
`;
}

const REDIRECIONA_PT = `<!DOCTYPE html>
<html lang="pt-PT"><head><meta charset="UTF-8" /><title>Ciclo</title>
<link rel="canonical" href="${SITE}lp/" />
<meta http-equiv="refresh" content="0; url=../?lang=pt" />
<script>location.replace('../?lang=pt')</script>
</head><body><a href="../?lang=pt">Ciclo</a></body></html>
`;

const raiz = path.join(__dirname, '..');
fs.mkdirSync(path.join(raiz, 'lp', 'pt'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'lp', 'index.html'), pagina());
fs.writeFileSync(path.join(raiz, 'lp', 'pt', 'index.html'), REDIRECIONA_PT);
console.log('lp/index.html (duas línguas) e lp/pt/index.html (redireciona)');
