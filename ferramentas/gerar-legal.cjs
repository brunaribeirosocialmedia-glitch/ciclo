// Gera as páginas legais do Ciclo: privacidade/index.html e termos/index.html.
// Cada página tem as duas línguas (PT-BR e PT-PT), com a mesma troca de idioma da landing page.
// Rodar: node ferramentas/gerar-legal.cjs
// Formato do texto: cada seção é [título, ...linhas]. Linha que começa com "- " vira item de lista.
// **negrito** é aceito. Ao mudar o que se faz com os dados de saúde, subir CONSENT_VERSAO no app.
const fs = require('fs');
const path = require('path');

const SITE = 'https://brunaribeirosocialmedia-glitch.github.io/ciclo/';
const RESPONSAVEL = 'Bruna Ribeiro';
const EMAIL = 'luafromciclo@gmail.com';
const VIGENCIA = { br: '17 de dezembro de 2026', pt: '17 de dezembro de 2026' };
// Representante na União Europeia (RGPD art. 27). Preencher antes de começar a vender.
const REPRESENTANTE_UE = null;

const repr = {
  br: REPRESENTANTE_UE ? `Representante na União Europeia (art. 27 do RGPD): ${REPRESENTANTE_UE}.` : 'Representante na União Europeia (art. 27 do RGPD): em designação. Os dados de contato serão publicados aqui.',
  pt: REPRESENTANTE_UE ? `Representante na União Europeia (art. 27.º do RGPD): ${REPRESENTANTE_UE}.` : 'Representante na União Europeia (art. 27.º do RGPD): em designação. Os dados de contacto serão publicados aqui.',
};

const PRIVACIDADE = {
  br: {
    titulo: 'Política de Privacidade · Ciclo',
    h1: 'Política de Privacidade',
    vigencia: `Em vigor desde ${VIGENCIA.br}.`,
    secoes: [
      ['Resumo',
        '- Usamos seus dados só para fazer o Ciclo funcionar para você: montar treino, refeições e avisos.',
        '- Dados de saúde (ciclo menstrual, dor, humor, peso e medidas) só são usados com a sua autorização explícita, que você pode retirar quando quiser.',
        '- Seus dados ficam em servidores na União Europeia (Irlanda).',
        '- Não vendemos, não compartilhamos para publicidade e não usamos ferramentas de rastreamento.',
        '- Você pode baixar seus dados ou excluir sua conta a qualquer momento, direto no app.'],
      ['Quem é responsável pelos seus dados',
        `O Ciclo é oferecido por **${RESPONSAVEL}**, pessoa física com residência no Brasil, que decide como e para que os dados são usados (a "responsável pelo tratamento").`,
        `Contato para qualquer assunto de privacidade: **${EMAIL}**.`,
        repr.br],
      ['O que é o Ciclo',
        'O Ciclo é um aplicativo web de bem-estar que sugere treinos em casa, ideias de refeições e cuidados com sono e pele de acordo com a fase do ciclo menstrual informada por você. Não é um dispositivo médico, não faz diagnóstico e não serve como método contraceptivo.'],
      ['Quais dados usamos',
        '- **Conta:** e-mail e senha. A senha é guardada de forma cifrada pelo nosso provedor de login; nós não temos acesso a ela.',
        '- **Perfil:** nome ou apelido, idade, altura, peso, objetivo, medidas, metas e alimentos de que você não gosta.',
        '- **Dados de saúde:** data de início e duração do ciclo, fase estimada, nível de dor, humor, refeições anotadas (o que comeu, a hora e se foi leve, normal ou pesada) e outros registros diários que você faz.',
        '- **Uso do app:** treinos marcados como feitos, check-lists do dia, copos de água, preferências (por exemplo, pular corda) e o nome que você dá à mascote.',
        '- **Avisos:** se você ligar os avisos da Lua, guardamos o endereço técnico de notificação do seu navegador e quais avisos você quer receber.',
        '- **Autorização:** data e hora em que você autorizou ou retirou a autorização para o uso dos dados de saúde.',
        '- **Dados técnicos:** endereço IP e informações do navegador, que os servidores registram automaticamente por segurança.',
        'Não pedimos documentos, localização, contatos, fotos nem dados de pagamento. Quando houver plano pago, o pagamento será feito diretamente com a Paddle (veja abaixo).'],
      ['Para que usamos e com qual base legal',
        '- **Criar e manter sua conta e oferecer o app:** execução do contrato que você aceita ao criar a conta (RGPD art. 6.º, n.º 1, al. b; LGPD art. 7.º, V).',
        '- **Usar os dados de saúde para adaptar treino, refeições e avisos:** seu consentimento explícito (RGPD art. 9.º, n.º 2, al. a; LGPD art. 11, I). Sem ele, esses dados não são guardados na nuvem.',
        '- **Segurança, prevenção de abuso e registros técnicos:** interesse legítimo em manter o serviço seguro (RGPD art. 6.º, n.º 1, al. f; LGPD art. 7.º, IX).',
        '- **Pagamentos e obrigações fiscais (quando houver plano pago):** execução do contrato e cumprimento de obrigação legal.'],
      ['Recomendações automáticas',
        'O treino e as refeições do dia são montados por regras automáticas, sem uma pessoa revisando e sem inteligência artificial. As regras consideram a fase estimada do ciclo, seu objetivo, a dor que você registrou, a hora e o tamanho das refeições que você anotou e seus treinos recentes. São sugestões de bem-estar, sem efeito jurídico ou semelhante sobre você, e você pode ignorá-las ou mudar o treino a qualquer momento.'],
      ['Onde os dados ficam',
        'Os dados da sua conta ficam no Supabase, em servidores na Irlanda (União Europeia). Uma cópia fica guardada no seu próprio aparelho, no armazenamento do navegador, para o app abrir rápido e funcionar com internet instável.',
        'A gestão do serviço é feita a partir do Brasil.'],
      ['Com quem compartilhamos',
        'Só com fornecedores que precisamos para o app funcionar, que tratam os dados em nosso nome e seguindo nossas instruções:',
        '- **Supabase Inc.:** banco de dados, login e funções do servidor (servidores na Irlanda).',
        '- **GitHub Inc.:** hospedagem das páginas do site e do app. Pode registrar o endereço IP de quem acessa.',
        '- **jsDelivr:** entrega uma biblioteca técnica usada pelo app. Pode registrar o endereço IP de quem acessa.',
        '- **Serviço de notificações do seu navegador** (Apple, Google ou Mozilla, conforme o aparelho): só se você ligar os avisos. O texto do aviso passa por esse serviço até chegar ao seu aparelho.',
        '- **Paddle:** quando houver plano pago, a Paddle é a revendedora oficial (Merchant of Record) e trata seus dados de pagamento como responsável independente, segundo a política de privacidade dela.',
        'Não vendemos dados, não usamos para publicidade e não compartilhamos com mais ninguém, exceto se a lei obrigar.'],
      ['Transferências para fora da União Europeia',
        'Alguns fornecedores são empresas dos Estados Unidos e a responsável está no Brasil. Quando há transferência de dados para fora da União Europeia, ela é feita com as garantias previstas no RGPD, como as cláusulas contratuais-padrão aprovadas pela Comissão Europeia ou o Quadro de Privacidade de Dados UE-EUA, conforme o fornecedor.'],
      ['Por quanto tempo guardamos',
        '- Enquanto sua conta existir.',
        '- Se você **retirar a autorização**, os dados de saúde e os avisos são apagados na hora. A conta continua, vazia, até você autorizar de novo ou excluí-la.',
        '- Se você **excluir a conta**, tudo é apagado na hora do banco de dados, inclusive o registro das autorizações.',
        '- Cópias de segurança automáticas do provedor, quando existirem, são substituídas em até 30 dias.',
        '- Registros técnicos dos servidores são mantidos pelo prazo curto definido por cada fornecedor.'],
      ['Seus direitos',
        'Você pode, a qualquer momento:',
        '- **acessar e levar seus dados:** no app, em Perfil › Privacidade e conta › Baixar meus dados (arquivo JSON);',
        '- **corrigir:** editando o perfil e os registros no próprio app;',
        '- **retirar a autorização** para os dados de saúde, sem afetar o que foi feito antes dela;',
        '- **excluir a conta:** em Perfil › Privacidade e conta › Excluir minha conta;',
        '- **pedir limitação ou se opor** a algum uso, e pedir informações sobre com quem os dados são compartilhados.',
        `Para qualquer pedido que não dê para fazer pelo app, escreva para **${EMAIL}**. Respondemos em até 15 dias (no máximo um mês).`,
        'Você também pode reclamar à autoridade de proteção de dados: em Portugal, a CNPD (cnpd.pt); no Brasil, a ANPD (gov.br/anpd); ou a autoridade do país onde você mora.'],
      ['Idade mínima',
        'O Ciclo é só para maiores de 18 anos. Se soubermos que uma conta pertence a alguém mais novo, ela será excluída.'],
      ['Segurança',
        'A comunicação é sempre cifrada (HTTPS). No banco de dados, regras de acesso garantem que cada conta só leia os próprios dados, e os dados de saúde só podem ser gravados com uma autorização ativa.'],
      ['Cookies e armazenamento no aparelho',
        'O Ciclo não usa cookies de publicidade nem de rastreamento. O app guarda no navegador apenas o que é estritamente necessário para funcionar: sua sessão de login, a cópia dos seus dados e a escolha de idioma. Por isso não há banner de cookies.'],
      ['Mudanças nesta política',
        'Se esta política mudar, a data no topo será atualizada e avisaremos no app. Se a mudança for sobre o uso dos dados de saúde, pediremos sua autorização de novo.'],
    ],
  },
  pt: {
    titulo: 'Política de Privacidade · Ciclo',
    h1: 'Política de Privacidade',
    vigencia: `Em vigor desde ${VIGENCIA.pt}.`,
    secoes: [
      ['Resumo',
        '- Usamos os teus dados só para fazer o Ciclo funcionar para ti: preparar treino, refeições e avisos.',
        '- Os dados de saúde (ciclo menstrual, dor, humor, peso e medidas) só são usados com a tua autorização explícita, que podes retirar quando quiseres.',
        '- Os teus dados ficam em servidores na União Europeia (Irlanda).',
        '- Não vendemos, não partilhamos para publicidade e não usamos ferramentas de rastreamento.',
        '- Podes descarregar os teus dados ou eliminar a tua conta a qualquer momento, diretamente na app.'],
      ['Quem é responsável pelos teus dados',
        `O Ciclo é disponibilizado por **${RESPONSAVEL}**, pessoa singular residente no Brasil, que decide como e para que os dados são usados (a "responsável pelo tratamento").`,
        `Contacto para qualquer assunto de privacidade: **${EMAIL}**.`,
        repr.pt],
      ['O que é o Ciclo',
        'O Ciclo é uma aplicação web de bem-estar que sugere treinos em casa, ideias de refeições e cuidados com o sono e a pele de acordo com a fase do ciclo menstrual que indicas. Não é um dispositivo médico, não faz diagnósticos e não serve como método contracetivo.'],
      ['Que dados usamos',
        '- **Conta:** email e palavra-passe. A palavra-passe é guardada de forma cifrada pelo nosso fornecedor de autenticação; não temos acesso a ela.',
        '- **Perfil:** nome ou alcunha, idade, altura, peso, objetivo, medidas, metas e alimentos de que não gostas.',
        '- **Dados de saúde:** data de início e duração do ciclo, fase estimada, nível de dor, humor, refeições registadas (o que comeste, a hora e se foi leve, normal ou pesada) e outros registos diários que fazes.',
        '- **Utilização da app:** treinos marcados como feitos, listas do dia, copos de água, preferências (por exemplo, saltar à corda) e o nome que dás à mascote.',
        '- **Avisos:** se ligares os avisos da Lua, guardamos o endereço técnico de notificação do teu navegador e os avisos que queres receber.',
        '- **Autorização:** data e hora em que deste ou retiraste a autorização para o uso dos dados de saúde.',
        '- **Dados técnicos:** endereço IP e informações do navegador, que os servidores registam automaticamente por segurança.',
        'Não pedimos documentos, localização, contactos, fotografias nem dados de pagamento. Quando houver plano pago, o pagamento será feito diretamente com a Paddle (ver abaixo).'],
      ['Para que usamos e com que fundamento',
        '- **Criar e manter a tua conta e disponibilizar a app:** execução do contrato que aceitas ao criar a conta (RGPD, art. 6.º, n.º 1, al. b).',
        '- **Usar os dados de saúde para adaptar treino, refeições e avisos:** o teu consentimento explícito (RGPD, art. 9.º, n.º 2, al. a). Sem ele, estes dados não são guardados na nuvem.',
        '- **Segurança, prevenção de abusos e registos técnicos:** interesse legítimo em manter o serviço seguro (RGPD, art. 6.º, n.º 1, al. f).',
        '- **Pagamentos e obrigações fiscais (quando houver plano pago):** execução do contrato e cumprimento de obrigações legais.'],
      ['Recomendações automáticas',
        'O treino e as refeições do dia são preparados por regras automáticas, sem revisão humana e sem inteligência artificial. As regras têm em conta a fase estimada do ciclo, o teu objetivo, a dor que registaste, a hora e o tamanho das refeições que registaste e os teus treinos recentes. São sugestões de bem-estar, sem efeitos jurídicos ou semelhantes sobre ti, e podes ignorá-las ou mudar o treino a qualquer momento.'],
      ['Onde ficam os dados',
        'Os dados da tua conta ficam no Supabase, em servidores na Irlanda (União Europeia). Uma cópia fica guardada no teu próprio dispositivo, no armazenamento do navegador, para a app abrir depressa e funcionar com internet instável.',
        'A gestão do serviço é feita a partir do Brasil.'],
      ['Com quem partilhamos',
        'Apenas com fornecedores de que precisamos para a app funcionar, que tratam os dados em nosso nome e segundo as nossas instruções:',
        '- **Supabase Inc.:** base de dados, autenticação e funções do servidor (servidores na Irlanda).',
        '- **GitHub Inc.:** alojamento das páginas do site e da app. Pode registar o endereço IP de quem acede.',
        '- **jsDelivr:** disponibiliza uma biblioteca técnica usada pela app. Pode registar o endereço IP de quem acede.',
        '- **Serviço de notificações do teu navegador** (Apple, Google ou Mozilla, conforme o dispositivo): só se ligares os avisos. O texto do aviso passa por esse serviço até chegar ao teu dispositivo.',
        '- **Paddle:** quando houver plano pago, a Paddle é a revendedora oficial (Merchant of Record) e trata os teus dados de pagamento como responsável independente, segundo a política de privacidade dela.',
        'Não vendemos dados, não os usamos para publicidade e não os partilhamos com mais ninguém, salvo obrigação legal.'],
      ['Transferências para fora da União Europeia',
        'Alguns fornecedores são empresas dos Estados Unidos e a responsável está no Brasil. Quando há transferência de dados para fora da União Europeia, é feita com as garantias previstas no RGPD, como as cláusulas contratuais-tipo aprovadas pela Comissão Europeia ou o Quadro de Privacidade de Dados UE-EUA, consoante o fornecedor.'],
      ['Durante quanto tempo guardamos',
        '- Enquanto a tua conta existir.',
        '- Se **retirares a autorização**, os dados de saúde e os avisos são apagados de imediato. A conta mantém-se, vazia, até voltares a autorizar ou a eliminares.',
        '- Se **eliminares a conta**, tudo é apagado de imediato da base de dados, incluindo o registo das autorizações.',
        '- As cópias de segurança automáticas do fornecedor, quando existam, são substituídas no prazo de 30 dias.',
        '- Os registos técnicos dos servidores são mantidos pelo prazo curto definido por cada fornecedor.'],
      ['Os teus direitos',
        'Podes, a qualquer momento:',
        '- **aceder aos teus dados e levá-los contigo:** na app, em Perfil › Privacidade e conta › Descarregar os meus dados (ficheiro JSON);',
        '- **retificar:** editando o perfil e os registos na própria app;',
        '- **retirar a autorização** para os dados de saúde, sem afetar o que foi feito antes;',
        '- **eliminar a conta:** em Perfil › Privacidade e conta › Eliminar a minha conta;',
        '- **pedir a limitação ou opor-te** a algum tratamento, e pedir informações sobre com quem os dados são partilhados.',
        `Para qualquer pedido que não consigas fazer na app, escreve para **${EMAIL}**. Respondemos no prazo de 15 dias (no máximo, um mês).`,
        'Também podes apresentar reclamação à autoridade de proteção de dados: em Portugal, a CNPD (cnpd.pt); ou a autoridade do país onde vives.'],
      ['Idade mínima',
        'O Ciclo destina-se apenas a maiores de 18 anos. Se soubermos que uma conta pertence a alguém mais novo, será eliminada.'],
      ['Segurança',
        'A comunicação é sempre cifrada (HTTPS). Na base de dados, regras de acesso garantem que cada conta só lê os próprios dados, e os dados de saúde só podem ser gravados com uma autorização ativa.'],
      ['Cookies e armazenamento no dispositivo',
        'O Ciclo não usa cookies de publicidade nem de rastreamento. A app guarda no navegador apenas o estritamente necessário para funcionar: a tua sessão, a cópia dos teus dados e a escolha de idioma. Por isso não há banner de cookies.'],
      ['Alterações a esta política',
        'Se esta política mudar, a data no topo será atualizada e avisaremos na app. Se a alteração disser respeito ao uso dos dados de saúde, voltaremos a pedir a tua autorização.'],
    ],
  },
};

const TERMOS = {
  br: {
    titulo: 'Termos de Uso · Ciclo',
    h1: 'Termos de Uso',
    vigencia: `Em vigor desde ${VIGENCIA.br}.`,
    secoes: [
      ['Quem somos e o que você aceita',
        `O Ciclo é oferecido por **${RESPONSAVEL}**, pessoa física com residência no Brasil (contato: **${EMAIL}**). Ao criar uma conta, você aceita estes Termos e declara ter lido a Política de Privacidade.`],
      ['Quem pode usar',
        'O Ciclo é só para maiores de 18 anos. A conta é pessoal: não compartilhe sua senha.'],
      ['O que o Ciclo é, e o que não é',
        'O Ciclo é uma ferramenta de bem-estar e organização. Ele sugere treinos em casa, ideias de refeições e cuidados com sono e pele a partir das informações que você dá.',
        '- Não é um dispositivo médico, não faz diagnóstico, não trata nem previne doenças.',
        '- Não serve como método contraceptivo nem para prever a fertilidade.',
        '- Não substitui médica, nutricionista, fisioterapeuta ou profissional de educação física.',
        'Se você tem alguma condição de saúde, está grávida, teve lesão recente ou sente dor, converse com profissionais de saúde antes de seguir os treinos. Pare o exercício se sentir dor, tontura ou falta de ar.'],
      ['Sua conta e seus dados',
        'Você é responsável pelas informações que coloca no app e por manter sua senha segura. Você pode baixar seus dados e excluir sua conta a qualquer momento, como explica a Política de Privacidade.'],
      ['Planos e pagamento',
        'O Ciclo pode ter um plano gratuito e um plano pago (Premium). Preço, o que cada plano inclui e a forma de renovação aparecem antes da compra.',
        'Os pagamentos são processados pela **Paddle**, que atua como revendedora oficial (Merchant of Record): é ela que cobra, emite o recibo e cuida de impostos e reembolsos, segundo os termos dela, que você aceita no momento da compra.',
        '- A assinatura renova automaticamente até você cancelar.',
        '- Você pode cancelar quando quiser; o acesso Premium continua até o fim do período já pago.',
        '- Se você mora na União Europeia, tem 14 dias para desistir de uma compra. Como o acesso Premium começa logo após a compra, pediremos seu consentimento para o início imediato; os detalhes do direito de desistência aparecem antes de pagar, conforme a lei do seu país.'],
      ['Uso correto',
        'Não use o Ciclo para fins ilegais, não tente acessar dados de outras pessoas, não interfira no funcionamento do serviço e não copie nem revenda o app ou seu conteúdo.'],
      ['Conteúdo e marca',
        'Os textos, treinos, ilustrações (incluindo a mascote Lua), o nome Ciclo e o código do app pertencem à responsável pelo Ciclo. Você pode usar o app para fins pessoais, sem copiar ou redistribuir o conteúdo.'],
      ['Disponibilidade e mudanças',
        'Fazemos o possível para o Ciclo funcionar sempre, mas podem acontecer interrupções para manutenção ou por falhas de fornecedores. Podemos melhorar, mudar ou retirar funções; se uma mudança afetar algo que você pagou, avisaremos antes.'],
      ['Responsabilidade',
        'As sugestões do Ciclo são gerais e de bem-estar. Na medida permitida por lei, não respondemos por danos causados pelo uso das sugestões sem os cuidados descritos acima. Nada nestes Termos limita os seus direitos de consumidora nem a responsabilidade por dolo ou culpa grave.'],
      ['Encerramento',
        'Você pode excluir sua conta a qualquer momento, no próprio app. Podemos suspender ou encerrar uma conta que viole estes Termos, avisando por e-mail quando possível.'],
      ['Lei aplicável',
        'Estes Termos seguem a lei brasileira, sem prejuízo das normas de proteção do consumidor do país onde você mora, que sempre se aplicam quando forem mais favoráveis a você. Em caso de problema, escreva primeiro para o contato acima: a ideia é resolver conversando.'],
      ['Mudanças nestes Termos',
        'Se estes Termos mudarem, a data no topo será atualizada e avisaremos no app com antecedência razoável. Continuar usando depois disso significa aceitar a nova versão; se não concordar, você pode excluir a conta.'],
    ],
  },
  pt: {
    titulo: 'Termos de Utilização · Ciclo',
    h1: 'Termos de Utilização',
    vigencia: `Em vigor desde ${VIGENCIA.pt}.`,
    secoes: [
      ['Quem somos e o que aceitas',
        `O Ciclo é disponibilizado por **${RESPONSAVEL}**, pessoa singular residente no Brasil (contacto: **${EMAIL}**). Ao criares uma conta, aceitas estes Termos e declaras ter lido a Política de Privacidade.`],
      ['Quem pode utilizar',
        'O Ciclo destina-se apenas a maiores de 18 anos. A conta é pessoal: não partilhes a tua palavra-passe.'],
      ['O que o Ciclo é, e o que não é',
        'O Ciclo é uma ferramenta de bem-estar e organização. Sugere treinos em casa, ideias de refeições e cuidados com o sono e a pele a partir das informações que forneces.',
        '- Não é um dispositivo médico, não faz diagnósticos, não trata nem previne doenças.',
        '- Não serve como método contracetivo nem para prever a fertilidade.',
        '- Não substitui médica, nutricionista, fisioterapeuta ou profissional de exercício físico.',
        'Se tens alguma condição de saúde, estás grávida, tiveste uma lesão recente ou sentes dor, fala com profissionais de saúde antes de seguires os treinos. Para o exercício se sentires dor, tonturas ou falta de ar.'],
      ['A tua conta e os teus dados',
        'És responsável pelas informações que colocas na app e por manter a tua palavra-passe segura. Podes descarregar os teus dados e eliminar a tua conta a qualquer momento, como explica a Política de Privacidade.'],
      ['Planos e pagamento',
        'O Ciclo pode ter um plano gratuito e um plano pago (Premium). O preço, o que cada plano inclui e a forma de renovação são apresentados antes da compra.',
        'Os pagamentos são processados pela **Paddle**, que atua como revendedora oficial (Merchant of Record): é ela que cobra, emite o recibo e trata de impostos e reembolsos, segundo os termos dela, que aceitas no momento da compra.',
        '- A subscrição renova-se automaticamente até a cancelares.',
        '- Podes cancelar quando quiseres; o acesso Premium mantém-se até ao fim do período já pago.',
        '- Se vives na União Europeia, tens 14 dias para desistir de uma compra. Como o acesso Premium começa logo após a compra, pediremos o teu consentimento para o início imediato; os detalhes do direito de livre resolução aparecem antes de pagares, nos termos da lei do teu país.'],
      ['Utilização correta',
        'Não uses o Ciclo para fins ilegais, não tentes aceder a dados de outras pessoas, não interfiras no funcionamento do serviço e não copies nem revendas a app ou o seu conteúdo.'],
      ['Conteúdo e marca',
        'Os textos, treinos, ilustrações (incluindo a mascote Lua), o nome Ciclo e o código da app pertencem à responsável pelo Ciclo. Podes usar a app para fins pessoais, sem copiar nem redistribuir o conteúdo.'],
      ['Disponibilidade e alterações',
        'Fazemos o possível para que o Ciclo funcione sempre, mas podem ocorrer interrupções para manutenção ou por falhas de fornecedores. Podemos melhorar, alterar ou retirar funcionalidades; se uma alteração afetar algo que pagaste, avisamos antes.'],
      ['Responsabilidade',
        'As sugestões do Ciclo são gerais e de bem-estar. Na medida permitida por lei, não respondemos por danos causados pelo uso das sugestões sem os cuidados descritos acima. Nada nestes Termos limita os teus direitos enquanto consumidora nem a responsabilidade por dolo ou culpa grave.'],
      ['Cessação',
        'Podes eliminar a tua conta a qualquer momento, na própria app. Podemos suspender ou encerrar uma conta que viole estes Termos, avisando por email sempre que possível.'],
      ['Lei aplicável',
        'Estes Termos regem-se pela lei brasileira, sem prejuízo das normas de proteção do consumidor do país onde vives, que se aplicam sempre que forem mais favoráveis para ti. Em caso de problema, escreve primeiro para o contacto acima: a ideia é resolver a conversar.'],
      ['Alterações a estes Termos',
        'Se estes Termos mudarem, a data no topo será atualizada e avisaremos na app com antecedência razoável. Continuar a utilizar depois disso significa aceitar a nova versão; se não concordares, podes eliminar a conta.'],
    ],
  },
};

const NOMES = {
  br: { lang: 'pt-BR', outra: 'pt', rotuloOutra: 'PT-PT', voltar: 'Voltar ao site', privacidade: 'Política de Privacidade', termos: 'Termos de Uso', app: 'Abrir o app' },
  pt: { lang: 'pt-PT', outra: 'br', rotuloOutra: 'PT-BR', voltar: 'Voltar ao site', privacidade: 'Política de Privacidade', termos: 'Termos de Utilização', app: 'Abrir a app' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

function secaoHtml([titulo, ...linhas]) {
  let html = `<h2>${esc(titulo)}</h2>`;
  let lista = false;
  for (const l of linhas) {
    if (l.startsWith('- ')) {
      if (!lista) { html += '<ul>'; lista = true; }
      html += `<li>${fmt(l.slice(2))}</li>`;
    } else {
      if (lista) { html += '</ul>'; lista = false; }
      html += `<p>${fmt(l)}</p>`;
    }
  }
  if (lista) html += '</ul>';
  return `<section>${html}</section>`;
}

const CSS = `
:root{--bg:#0f0f13;--sup:#1a1a24;--borda:#2e2e3e;--txt:#f1f0f5;--mut:#a3a2b3;--lil:#c084fc}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--txt);font:16px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.topo{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:760px;margin:0 auto;padding:18px 22px}
.marca{font-weight:800;font-size:22px;color:var(--txt);text-decoration:none;letter-spacing:-.02em}.marca span{color:var(--lil)}
.troca{color:var(--mut);font-size:13px;border:1px solid var(--borda);border-radius:999px;padding:6px 12px;text-decoration:none}
main{max-width:760px;margin:0 auto;padding:8px 22px 56px}
h1{font-size:30px;line-height:1.2;margin:18px 0 6px;letter-spacing:-.02em}
.vig{color:var(--mut);font-size:14px;margin:0 0 28px}
section{background:var(--sup);border:1px solid var(--borda);border-radius:16px;padding:20px 20px 8px;margin-bottom:14px}
h2{font-size:18px;margin:0 0 10px;color:var(--lil)}
p,li{color:#d9d8e3;font-size:15px}
p{margin:0 0 12px}ul{margin:0 0 12px;padding-left:20px}li{margin-bottom:7px}
strong{color:var(--txt)}
.rodape{max-width:760px;margin:0 auto;padding:0 22px 40px;display:flex;flex-wrap:wrap;gap:16px;font-size:14px}
.rodape a{color:var(--mut)}
@media(min-width:700px){h1{font-size:38px}section{padding:24px 26px 12px}}
html[data-idioma="pt"] .i-br,html:not([data-idioma="pt"]) .i-pt{display:none}`;

const SCRIPT_IDIOMA = `(function(){
  var META=__META__;
  function ler(){try{return localStorage.getItem('ciclo_lp_idioma')}catch(e){return null}}
  var q=(location.search.match(/[?&]lang=(pt|br)/)||[])[1];
  var l=q||ler()||(/^pt-(pt|ao|mz|cv|gw|st|tl)/i.test(navigator.language||'')?'pt':'br');
  function aplicar(l){var d=document.documentElement;d.setAttribute('data-idioma',l);d.lang=META[l].lang;document.title=META[l].titulo;}
  aplicar(l);
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-idioma]');if(!a)return;e.preventDefault();
    var n=a.getAttribute('data-idioma');aplicar(n);try{localStorage.setItem('ciclo_lp_idioma',n)}catch(e){}
    history.replaceState(null,'','?lang='+n);window.scrollTo(0,0);});
})();`;

function pagina(doc, pasta) {
  const meta = {};
  for (const k of ['br', 'pt']) meta[k] = { lang: NOMES[k].lang, titulo: doc[k].titulo };
  const corpo = (k) => {
    const n = NOMES[k], d = doc[k];
    return `<div class="i-${k}" lang="${n.lang}">
<header class="topo"><a class="marca" href="../lp/">Ci<span>clo</span></a><a class="troca" href="?lang=${n.outra}" data-idioma="${n.outra}">${n.rotuloOutra}</a></header>
<main><h1>${esc(d.h1)}</h1><p class="vig">${esc(d.vigencia)}</p>
${d.secoes.map(secaoHtml).join('\n')}
</main>
<footer class="rodape"><a href="../lp/">${esc(n.voltar)}</a><a href="../privacidade/">${esc(n.privacidade)}</a><a href="../termos/">${esc(n.termos)}</a><a href="../">${esc(n.app)}</a></footer>
</div>`;
  };
  return `<!DOCTYPE html>
<html lang="pt-BR" data-idioma="br">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(doc.br.titulo)}</title>
<link rel="canonical" href="${SITE}${pasta}/" />
<meta name="theme-color" content="#0f0f13" />
<link rel="icon" href="../icons/icone-192.png" />
<style>${CSS}</style>
<script>${SCRIPT_IDIOMA.replace('__META__', () => JSON.stringify(meta))}</script>
</head>
<body>
${corpo('br')}
${corpo('pt')}
</body>
</html>
`;
}

const raiz = path.join(__dirname, '..');
for (const [pasta, doc] of [['privacidade', PRIVACIDADE], ['termos', TERMOS]]) {
  fs.mkdirSync(path.join(raiz, pasta), { recursive: true });
  fs.writeFileSync(path.join(raiz, pasta, 'index.html'), pagina(doc, pasta));
}
console.log('privacidade/index.html e termos/index.html (duas línguas)');
