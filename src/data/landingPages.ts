import type { ContentBlock } from './tratamentos';

export interface TreatmentLandingPage {
  slug: string;
  heroTitle: string;
  heroCtaHref: string;
  contentHeading: string;
  seoTitle: string;
  seoDescription: string;
  blocks: ContentBlock[];
}

export const TREATMENT_LANDING_PAGES: Record<string, TreatmentLandingPage> = {
  'tendinite-aquiles-sao-paulo': {
    slug: 'tendinite-aquiles-sao-paulo',
    heroTitle: 'Tendinite de Aquiles',
    heroCtaHref: '/obrigado-whatsapp/',
    contentHeading: 'Tendinite de Aquiles',
    seoTitle: 'Tendinite de Aquiles em São Paulo | Dr. Fábio Hirata',
    seoDescription:
      'Dor, rigidez ou inflamação no Tendão de Aquiles? Entenda a diferença entre sobrecarga e tendinopatia e agende uma avaliação em São Paulo.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Dor no Tendão de Aquiles, rigidez ao caminhar ou incômodo ao praticar atividade física podem indicar sobrecarga ou lesão que precisa ser avaliada.',
          },
        ],
      },
      { type: 'heading', text: 'Sinais que merecem atenção' },
      {
        type: 'list',
        items: [
          'Dor atrás do tornozelo ou próxima ao calcanhar',
          'Rigidez ao levantar ou iniciar a caminhada',
          'Dor durante corrida, caminhada ou subida de escadas',
          'Sensibilidade ou inchaço no trajeto do tendão',
          'Redução de força ou dificuldade para ficar na ponta do pé',
        ],
      },
      { type: 'heading', text: 'O que essa dor pode significar' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Dor atrás do tornozelo nem sempre tem a mesma origem. A avaliação procura distinguir situações diferentes:',
          },
        ],
      },
      {
        type: 'list',
        items: [
          [
            { text: 'Sobrecarga.', bold: true },
            {
              text: ' Dor ligada a um aumento de caminhada, corrida, escadas ou mudança de calçado, muitas vezes no início do quadro.',
            },
          ],
          [
            { text: 'Tendinopatia.', bold: true },
            {
              text: ' Dor e rigidez que se mantêm por semanas, com o tendão sensível no trajeto ou perto do calcanhar. No uso cotidiano, muita gente chama isso de tendinite. Em quadros prolongados, o processo principal costuma ser a tendinopatia, e a inflamação pode estar presente em fases do quadro.',
            },
          ],
          [
            { text: 'Outras lesões da região.', bold: true },
            {
              text: ' Irritação na inserção do tendão, incômodo associado ao osso do calcanhar e lesões parciais ou completas do tendão. Uma dor súbita, com estalo ou sensação de pedrada, e dificuldade para ficar na ponta do pé pede avaliação rápida, em geral no pronto atendimento.',
            },
          ],
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'A página de lesões do tendão calcâneo detalha a ruptura: ' },
          { text: 'Lesões no tendão calcâneo', href: '/tratamentos/lesoes-no-tendao-calcaneo/' },
          { text: '.' },
        ],
      },
      { type: 'heading', text: 'Como é a avaliação ortopédica' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Na consulta, o especialista em pé e tornozelo ouve desde quando a dor começou, o que a piora e qual é a rotina de atividade e calçados. O exame observa o trajeto do tendão, o inchaço, a força e a mobilidade do tornozelo. Exames de imagem entram quando a avaliação indica.',
          },
        ],
      },
      { type: 'heading', text: 'Quais caminhos podem ser considerados' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O plano depende da causa, do tempo de sintomas e da rotina. Podem fazer parte do cuidado a mudança da carga de atividade, a reabilitação, o fortalecimento, a orientação de calçados e outras medidas definidas na consulta. Em situações selecionadas, outras opções, inclusive cirúrgicas, podem ser discutidas. O exame é que define o caminho. Não há um prazo único de recuperação.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'A página geral de tendinites do pé e do tornozelo está em ' },
          { text: 'Tendinites do pé e tornozelo', href: '/tratamentos/tendinites-do-pe-e-tornozelo/' },
          { text: '.' },
        ],
      },
    ],
  },
  joanete: {
    slug: 'joanete',
    heroTitle: 'Joanete',
    heroCtaHref:
      'https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+servi%C3%A7os+do+Dr.+F%C3%A1bio+Hirata&type=phone_number&app_absent=0',
    contentHeading: 'Joanete',
    seoTitle: 'Joanete (Hálux Valgo) em São Paulo | Dr. Fábio Hirata',
    seoDescription:
      'Dor, dificuldade com calçados ou limitação para caminhar? Veja quando procurar avaliação para joanete e como agendar com o Dr. Fábio Hirata em São Paulo.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O joanete, também chamado de hálux valgo, ocorre quando o dedão se desvia em direção aos outros dedos, formando uma proeminência na parte interna do pé. Além da alteração no formato, podem surgir dor, sensibilidade, dificuldade para usar sapatos fechados e desconforto durante a caminhada.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Calçados apertados e de bico fino podem piorar os sintomas, mas fatores anatômicos e histórico familiar também têm papel importante no desenvolvimento do problema.',
          },
        ],
      },
      { type: 'heading', text: 'Sintomas que levam o paciente à avaliação' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O formato do pé, sozinho, não é o único motivo de consulta. A avaliação costuma ser procurada quando aparece:',
          },
        ],
      },
      {
        type: 'list',
        items: [
          'dor na proeminência interna do pé ou ao redor do dedão;',
          'dificuldade para usar calçados fechados, de bico fino ou com salto;',
          'limitação para caminhar, ficar em pé por mais tempo ou manter a rotina;',
          'sensibilidade, vermelhidão ou incômodo ao apoio;',
          'desvio do dedão que passa a atrapalhar os dedos ao lado.',
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Calçados apertados podem piorar esses sintomas. Histórico familiar e o formato do pé também participam do quadro.',
          },
        ],
      },
      { type: 'heading', text: 'Como é o tratamento do joanete?' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Nos casos em que o principal objetivo é aliviar os sintomas, podem ser indicados ajustes nos calçados e outras medidas conservadoras. Espaçadores podem ajudar no conforto em situações específicas, mas não corrigem a deformidade.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Quando há dor persistente, limitação para caminhar ou dificuldade importante para usar calçados, o ortopedista especialista em pé e tornozelo pode avaliar a indicação de tratamento cirúrgico. A técnica depende das características de cada paciente e do grau da deformidade.',
          },
        ],
      },
      { type: 'heading', text: 'Quando a cirurgia pode ser considerada' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A cirurgia pode entrar na conversa quando a dor, a dificuldade com calçados ou a limitação para caminhar permanecem e atrapalham o dia a dia. A indicação é definida na avaliação médica, de acordo com o exame, as radiografias quando necessárias e as características de cada paciente. Ter joanete não significa que a cirurgia seja necessária.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'O nome clínico, hálux valgo, está em ' },
          { text: 'Hálux valgo (joanete)', href: '/tratamentos/halux-valgo-joanete/' },
          { text: '. A ficha deste tratamento está em ' },
          { text: 'Joanete', href: '/tratamentos/joanete/' },
          { text: '.' },
        ],
      },
    ],
  },
  'neuroma-de-morton': {
    slug: 'neuroma-de-morton',
    heroTitle: 'Neuroma de Morton',
    heroCtaHref:
      'https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+servi%C3%A7os+do+Dr.+F%C3%A1bio+Hirata&type=phone_number&app_absent=0',
    contentHeading: 'Neuroma de Morton',
    seoTitle: 'Neuroma de Morton em São Paulo | Dr. Fábio Hirata',
    seoDescription:
      'Dor na frente do pé, formigamento, dormência ou sensação de choque? Veja quando procurar avaliação para Neuroma de Morton e como agendar.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O Neuroma de Morton é um espessamento que ocorre em um dos nervos interdigitais do antepé. A compressão do nervo pode causar dor na região plantar, principalmente entre os metatarsos, além de formigamento, dormência e sensação de choque nos dedos.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Os sintomas costumam piorar ao caminhar, correr ou usar calçados fechados e apertados. O terceiro espaço entre os metatarsos é o local mais frequentemente acometido.',
          },
        ],
      },
      { type: 'heading', text: 'Sintomas mais relatados' },
      {
        type: 'paragraph',
        segments: [{ text: 'Além da dor na região plantar, os pacientes costumam descrever:' }],
      },
      {
        type: 'list',
        items: [
          'dor na parte da frente do pé, em geral entre o terceiro e o quarto dedos;',
          'sensação de caminhar sobre uma pedrinha ou uma dobra na meia;',
          'formigamento ou dormência nos dedos;',
          'sensação de choque ao apoio ou ao apertar o antepé;',
          'piora com calçado fechado, salto, caminhada longa ou corrida.',
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Tirar o sapato e massagear o pé costuma aliviar parte do incômodo na hora. Os sintomas podem voltar ao calçar de novo.',
          },
        ],
      },
      { type: 'heading', text: 'Quando procurar avaliação especializada' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Vale agendar uma avaliação quando a dor na frente do pé, o formigamento, a dormência ou a sensação de choque se repetem, atrapalham a caminhada ou limitam o calçado. O diagnóstico é feito na consulta, com o exame do pé. Exames de imagem complementam a avaliação em casos selecionados.',
          },
        ],
      },
      { type: 'heading', text: 'Como é o tratamento do Neuroma de Morton?' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O tratamento inicial costuma envolver medidas conservadoras, como mudança no tipo de calçado, fisioterapia, controle das atividades que aumentam a sobrecarga e outras medidas definidas após avaliação médica.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Quando os sintomas persistem apesar do tratamento conservador, o ortopedista especialista em pé e tornozelo pode avaliar outras possibilidades de tratamento, incluindo procedimentos cirúrgicos em casos selecionados.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'A ficha resumida deste tratamento está em ' },
          { text: 'Neuroma de Morton', href: '/tratamentos/neuroma-de-morton/' },
          { text: '.' },
        ],
      },
    ],
  },
};
