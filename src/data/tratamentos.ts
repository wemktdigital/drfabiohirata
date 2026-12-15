export interface TextSegment {
  text: string;
  href?: string;
  bold?: boolean;
}

export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; segments: TextSegment[] }
  | { type: 'list'; items: (string | TextSegment[])[] }
  | { type: 'cta'; label: string; href: string };

export interface TratamentoItem {
  slug: string;
  title: string;
  cardExcerpt: string;
  seoTitle: string;
  seoDescription: string;
  blocks: ContentBlock[];
}

export const TRATAMENTOS: TratamentoItem[] = [
  {
    "slug": "fascite-plantar-esporao-do-calcaneo",
    "title": "Fascite plantar (esporão do calcâneo)",
    "cardExcerpt": "A fascite plantar é uma condição dolorosa causada pela inflamação da fáscia plantar, um tecido na parte inferior do pé. A...",
    "seoTitle": "Fascite plantar (esporão do calcâneo) - Dr. Fábio Hirata",
    "seoDescription": "A fascite plantar é uma condição dolorosa causada pela inflamação da fáscia plantar, um tecido na parte inferior do pé. A dor geralmente ocorre no calcanhar e ao longo da sola do pé, especialmente após períodos de inatividade ou atividade intensa",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "A fascite plantar é uma condição dolorosa causada pela inflamação da fáscia plantar, um tecido na parte inferior do pé. A dor geralmente ocorre no calcanhar e ao longo da sola do pé, especialmente após períodos de inatividade ou atividade intensa. Fatores de risco incluem atividades de alto impacto, calçados inadequados e obesidade. O tratamento envolve repouso, aplicação de gelo, alongamentos, uso de palmilhas e, em casos graves, intervenções médicas. O diagnóstico precoce e o tratamento adequado são essenciais para uma recuperação eficaz."
          }
        ]
      }
    ]
  },
  {
    "slug": "tendinites-do-pe-e-tornozelo",
    "title": "Tendinites do pé e tornozelo",
    "cardExcerpt": "As tendinites do pé e tornozelo são condições dolorosas causadas pela inflamação dos tendões nessas áreas. Os tendões são...",
    "seoTitle": "Tendinites do Pé e Tornozelo em São Paulo | Dr. Fábio Hirata",
    "seoDescription": "Dor nos tendões do pé e do tornozelo, inclusive no Tendão de Aquiles. Veja como é a avaliação e agende com especialista em São Paulo.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "As tendinites do pé e do tornozelo são quadros de dor nos tendões da região. Os tendões ligam os músculos aos ossos e participam do movimento. Sobrecarga, lesão ou esforço repetitivo podem deixar o tendão doloroso, sensível e inchado, com dificuldade para movimentar o pé."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Entre os tendões dessa região estão o tendão de Aquiles, o tendão tibial posterior e os tendões fibulares."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "No Tendão de Aquiles, a dor costuma aparecer atrás do tornozelo ou perto do calcanhar, com rigidez ao começar a caminhar. A página específica explica sobrecarga, tendinopatia e outras lesões, além de como funciona a avaliação: "
          },
          {
            "text": "Tendinite de Aquiles em São Paulo",
            "href": "/tendinite-aquiles-sao-paulo/"
          },
          {
            "text": "."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Lesões desse tendão, inclusive a ruptura, estão em "
          },
          {
            "text": "Lesões no tendão calcâneo",
            "href": "/tratamentos/lesoes-no-tendao-calcaneo/"
          },
          {
            "text": "."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O cuidado depende do tendão afetado, do tempo de sintomas e da rotina. Podem entrar mudança de carga, reabilitação, orientação de calçados e, quando o médico indicar, medicação ou imobilização temporária. A avaliação ortopédica define o caminho, com o objetivo de aliviar a dor e recuperar a função no tempo de cada caso."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20tendinites%20do%20p%C3%A9%20e%20tornozelo%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  },
  {
    "slug": "fraturas-do-pe-e-tornozelo",
    "title": "Fraturas do pé e tornozelo",
    "cardExcerpt": "As fraturas do pé e tornozelo são lesões ósseas que podem ocorrer devido a traumas diretos, quedas, torções graves ou...",
    "seoTitle": "Fratura de Tornozelo e do Pé em São Paulo | Dr. Fábio Hirata",
    "seoDescription": "Saiba a diferença entre acompanhamento no consultório e situações de urgência nas fraturas do tornozelo e do pé. Agende uma avaliação especializada.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "As fraturas do pé e do tornozelo são lesões dos ossos da região. Podem ocorrer por queda, entorse grave, trauma direto ou esforço repetitivo. Podem envolver a tíbia e a fíbula, no tornozelo, ou ossos do pé, como metatarsos, calcâneo e tálus."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sinais mais comuns são dor intensa, inchaço, hematoma, dificuldade para apoiar o peso e, em alguns casos, deformidade visível."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Fratura de tornozelo"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Há fraturas estáveis, que podem ser tratadas com imobilização, e fraturas desviadas ou instáveis, em que a cirurgia pode ser necessária para realinhar e fixar os ossos. O tipo e a gravidade é que definem o caminho, a partir do exame e das radiografias. Outros exames entram quando a avaliação pede."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Depois do primeiro atendimento, o acompanhamento ortopédico observa a consolidação e a recuperação do movimento, da força e da marcha. O tempo varia conforme a fratura e o tratamento."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Pronto atendimento e consultório"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Dor intensa depois de uma queda ou entorse, deformidade, ferimento aberto ou incapacidade de apoiar o pé pedem avaliação no pronto atendimento. O consultório é o lugar do acompanhamento, da segunda opinião, da dúvida sobre cirurgia e da recuperação depois do atendimento inicial."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Como agendar a avaliação especializada"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "No consultório, em São Paulo, a consulta inclui a história da lesão, o exame e a revisão dos exames já feitos. O agendamento com a equipe é pelo WhatsApp. Quadros agudos, com dor intensa e dificuldade para apoiar, devem ser vistos antes no pronto atendimento."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20fratura%20de%20tornozelo%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  },
  {
    "slug": "pe-plano-pe-chato",
    "title": "Pé plano (pé chato)",
    "cardExcerpt": "O pé plano, também conhecido como pé chato, é uma condição em que o arco do pé é menor do que o normal, resultando em uma...",
    "seoTitle": "Pé Plano (Pé Chato) em São Paulo | Dr. Fábio Hirata",
    "seoDescription": "Pé plano nem sempre causa dor. Entenda a diferença entre alteração sem sintomas e quadros com dor ou limitação e quando procurar avaliação.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O pé plano, conhecido como pé chato, é a queda do arco da parte interna do pé quando a pessoa está em pé. É um motivo frequente de consulta com o especialista em pé e tornozelo. Ter o arco mais baixo, por si só, não significa doença nem indica cirurgia."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Quando não há sintomas"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Muitas pessoas nascem com o arco mais baixo ou percebem isso na família e seguem sem dor, sem limitação para caminhar e sem dificuldade de calçado. Nessa situação, em geral não há um tratamento específico. A avaliação serve para confirmar que se trata desse quadro e orientar se alguma medida é necessária."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Quando há dor ou limitação"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Em outros casos, o pé plano vem acompanhado de sintomas. A avaliação ajuda a entender a causa e o que está limitando a rotina:"
          }
        ]
      },
      {
        "type": "list",
        "items": [
          "dor no arco, na parte interna do pé ou no tornozelo;",
          "cansaço ao caminhar ou ficar em pé;",
          "dificuldade com alguns calçados ou com atividade física;",
          "sensação de instabilidade ou de o pé cedendo para dentro;",
          "limitação progressiva em adolescentes e adultos que antes não sentiam dor."
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Crianças e adultos são avaliados de formas diferentes. No adulto, a queda do arco pode existir desde cedo ou surgir com o tempo. O exame físico, e os exames de imagem quando indicados, distinguem essas situações."
          }
        ]
      },
      {
        "type": "heading",
        "text": "Quais caminhos podem ser considerados"
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Quem não tem dor costuma precisar apenas de orientação. Quem tem sintomas pode receber um plano com calçados, alongamento e fortalecimento, em especial da panturrilha, ajuste de atividade e palmilhas quando indicadas. A cirurgia é uma possibilidade em casos selecionados, com dor ou limitação que permanecem, e só depois da avaliação. Ela não é o passo seguinte automático de um cuidado inicial."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O atendimento é feito em São Paulo, na Vila Nova Conceição, pelo Dr. Fábio Hirata, ortopedista especialista em pé e tornozelo (CRM 168367, RQE 81071)."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20p%C3%A9%20plano%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  },
  {
    "slug": "pe-cavo",
    "title": "Pé cavo",
    "cardExcerpt": "O pé cavo é uma condição em que o arco longitudinal do pé é mais pronunciado do que o normal. Isso pode causar...",
    "seoTitle": "Pé cavo - Dr. Fábio Hirata",
    "seoDescription": "O pé cavo é uma condição em que o arco longitudinal do pé é mais pronunciado do que o normal. Isso pode causar desconforto, rigidez e dificuldade de equilíbrio ao caminhar. O tratamento costuma envolver o uso de palmilhas ortopédicas para fornecer suporte adequado ao arco",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O Pé Cavo é aquele cujo o arco medial do pé é mais acentuado, ou seja, é o oposto do pé plano."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Na grande maioria das vezes, a causa do pé cavo é constitucional e não está relacionado a nenhum problema de saúde. No entanto, em algumas situações, pode estar relacionados a certas patologias como, por exemplo, a doença de Charcot Marrie Tooth. Nesses casos, o pé cavo pode ser mais grave e gerar sintomas."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sintomas podem variar bastante. Nos casos leves, os pacientes podem não sentir nada. Nos casos moderados e graves, podem apresentar queixas como metatarsalgia, dor na face lateral do pé e tornozelo, entorses de repetição, entre outros."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O diagnóstico é feito clinicamente, ou seja, basta o exame fisico para identicar se um pé é cavo. Os exames complementares servem para demonstrar o grau da deformidade e também avaliar outras condições associadas."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O tratamento inicial é feito com o objetivo de aliviar os sintomas dolorosos, principalmente com a adequação de calçados. Na falha do tratamento conservador, está indicado o tratamento cirúrgico."
          }
        ]
      }
    ]
  },
  {
    "slug": "lesoes-ligamentares-do-tornozelo-ruptura-de-ligamentos",
    "title": "Lesões ligamentares do tornozelo (ruptura de ligamentos)",
    "cardExcerpt": "Lesões ligamentares do tornozelo, como a ruptura de ligamentos, ocorrem quando os ligamentos que conectam os ossos do...",
    "seoTitle": "Lesões ligamentares do tornozelo (ruptura de ligamentos) - Dr. Fábio Hirata",
    "seoDescription": "Lesões ligamentares do tornozelo, como a ruptura de ligamentos, ocorrem quando os ligamentos que conectam os ossos do tornozelo se esticam além do normal devido a um trauma súbito, como uma torção excessiva",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Lesões ligamentares do tornozelo, como a ruptura de ligamentos, ocorrem quando os ligamentos que conectam os ossos do tornozelo se esticam além do normal devido a um trauma súbito, como uma torção excessiva. Isso pode causar dor intensa, inchaço e instabilidade no tornozelo, dificultando a capacidade de suportar peso."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O tratamento varia de repouso, gelo, compressão e elevação (método RICE) a fisioterapia e, em casos graves, cirurgia para reparar o ligamento danificado. É crucial buscar avaliação médica imediata para um diagnóstico preciso e um plano de tratamento adequado, pois negligenciar uma lesão ligamentar pode levar a complicações a longo prazo."
          }
        ]
      }
    ]
  },
  {
    "slug": "entorses-do-tornozelo",
    "title": "Entorses do Tornozelo",
    "cardExcerpt": "Entorses de tornozelo, comuns em esportes, variam em sintomas e podem necessitar de avaliação ortopédica para tratamento.",
    "seoTitle": "Entorses do Tornozelo - Dr. Fábio Hirata",
    "seoDescription": "Entorses de tornozelo, comuns em esportes, variam em sintomas e podem necessitar de avaliação ortopédica para tratamento.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os traumas torcionais do tornozelo ou entorses são muito comuns no dia a dia e principalmente na prática esportiva. Por essa razão são uma das principais causas de procura pelo ortopedista."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sintomas após esse tipo de trauma podem variar bastante. Dor, inchaço, dificuldade para apoiar o pé são alguns desses sintomas."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Na maioria dos casos de entorse apenas as estruturas ligamentares são lesionadas, principalmente os laterais. Em alguns casos, outras estruturas podem ser lesionadas como ossos do tornozelo e do pé. É importante diferenciar esses casos pois o tratamento é diferente."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Após um episódio de entorse, é importante procurar um médico ortopedista para a avaliação e tratamento adequado."
          }
        ]
      }
    ]
  },
  {
    "slug": "lesoes-no-tendao-calcaneo",
    "title": "Lesões no Tendão Calcâneo",
    "cardExcerpt": "Lesões no tendão de Aquiles, traumáticas ou inflamatórias, podem necessitar de tratamento conservador ou cirúrgico.",
    "seoTitle": "Lesões no Tendão Calcâneo - Dr. Fábio Hirata",
    "seoDescription": "Lesões no tendão de Aquiles, traumáticas ou inflamatórias, podem necessitar de tratamento conservador ou cirúrgico.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O tendão calcâneo ou tendão de aquiles é formado pela junção da musculatura do tríceps sural (musculatura da panturrilha). As lesões neste tendão podem ocorrer por causas traumáticas ou inflamatórias."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Em um evento de trauma, seja direto ou indireto, pode ocorrer a ruptura do tendão. Neste caso, o paciente irá sentir uma dor súbita na região posterior do tornozelo, algo semelhante a uma “pedrada”."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Caso sinta uma dor deste tipo, procure imediatamente o pronto socorro para que seja realizado o diagnóstico precoce e correto e que a melhor conduta terapêutica seja tomada."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Nos casos inflamatórios, o paciente pode sentir uma dor insidiosa e progressiva na região do tendão calcâneo. Isso pode ocorrer por diversos motivos: sobrecarga mecânica, artropatias inflamatórias, exercícios físicos em excesso ou realizados de maneira inadequada, entre outros."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O tratamento conservador com uso de calçados adequados, fisioterapia adequada e analgésicos resolve boa parte das tendinopatias (tendinites) do tendão de aquiles. O tratamento cirúrgico é reservado para os casos em que há falha do tratamento conservador."
          }
        ]
      }
    ]
  },
  {
    "slug": "deformidades-dos-dedos",
    "title": "Deformidades dos Dedos",
    "cardExcerpt": "Deformidades dos dedos como garra, martelo e malho, causadas por calçados inadequados, podem requerer cirurgia se...",
    "seoTitle": "Deformidades dos Dedos - Dr. Fábio Hirata",
    "seoDescription": "Deformidades dos dedos como garra, martelo e malho, causadas por calçados inadequados, podem requerer cirurgia se persistentes.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Quando falamos em deformidades dos dedos , estamos nos referindo às principais deformidades que podem acontecer nos dedos menores dos pés (2o ao 5o dedos)."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "As principais deformidades são: dedos em garra, dedo em martelo e dedo em malho. Em todas essas deformidades, os dedos menores do pé (2,3,4,5 dedos) assumem uma posição de flexão."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O que vai diferenciar em cada uma dessas deformidades será a articulação acometida. A causa principal é o uso crônico de calçados inadequados nos quais os dedos menores se apertam e assumem essa posição para que caibam dentro do calçado."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sintomas podem variar de dores leves com o uso de calçados fechados até calosidades dolorosas. Em casos mais extremos o aparecimento de úlceras pode ocorrer por conta desse atrito excessivo dos dedos."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O tratamento pode variar bastante de acordo com o grau da deformidade e se a mesma é flexível ou rígida. Inicialmente o tratamento consiste em utilizar calçados com a parte da frente larga e alta o suficiente para acomodar os dedos de maneira adequada."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "No caso de falha do tratamento conservador, está indicado o tratamento cirúrgico, que pode envolver liberações tendíneas em casos flexíveis ou até mesmo cortes ósseos nos casos de deformidades rígidas."
          }
        ]
      }
    ]
  },
  {
    "slug": "fascite-plantar",
    "title": "Fascite Plantar",
    "cardExcerpt": "Esporão não causa dor na fascite plantar, tratada com alongamento, calçados adequados e analgésicos.",
    "seoTitle": "Fascite Plantar - Dr. Fábio Hirata",
    "seoDescription": "Esporão não causa dor na fascite plantar, tratada com alongamento, calçados adequados e analgésicos.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Popularmente conhecida como Esporão, a Fascite Plantar é um processo inflamatório localizado na fáscia plantar (tecido localizado na região plantar do pé)."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Esporão é uma proeminência óssea na região plantar do calcâneo que na maioria das vezes não está associada a causa da dor."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os principais fatores de risco para essa doença são: obesidade, impactos repetitivos na região do calcanhar, uso de calçados inadequados, encurtamento da musculatura da cadeia posterior, entre outros."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Geralmente essa patologia é caracterizada por fortes dores na região plantar do calcanhar principalmente nos primeiros passos do dia ou após permanecer longos períodos em ortostase. O diagnóstico é clínico, ou seja, não é necessário exames complementares. Uma anamnese e um exame físico bem feito, na maior parte das vezes, são suficientes."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Exames complementares são reservados apenas para os casos que não resolvem com o tratamento habitual inicial. O tratamento conservador (não cirúrgico) é o tratamento de escolha para essa patologia, pois resolve a enorme maioria dos casos. Ele é baseado em alongamento da cadeia posterior, uso de calçados adequados e analgésicos."
          }
        ]
      }
    ]
  },
  {
    "slug": "halux-valgo-joanete",
    "title": "Hálux Valgo (Joanete)",
    "cardExcerpt": "Joanete, ou hálux valgo, é uma deformidade do dedo do pé, tratada com calçados adequados ou cirurgia.",
    "seoTitle": "Hálux Valgo (Joanete) em São Paulo | Dr. Fábio Hirata",
    "seoDescription": "O hálux valgo é a deformidade conhecida como joanete. Veja causas, sintomas e quando a avaliação especializada ajuda a definir o cuidado.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Popularmente conhecido como joanete, o hálux valgo é uma deformidade em que o primeiro dedo se desvia em direção aos demais e o primeiro metatarso se desvia para o lado interno. O joanete é a proeminência da cabeça desse metatarso. É mais frequente em mulheres."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "A causa é multifatorial. Entre os fatores estão a herança genética e o uso de calçados com a frente estreita ou salto alto. Esses calçados podem piorar os sintomas. O formato do pé e o histórico familiar também participam."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sintomas variam. Há quem procure avaliação pelo incômodo com o formato. Em outros casos surgem dor, dificuldade para calçar e deformidades nos dedos ao lado."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O diagnóstico é clínico e radiográfico. A avaliação inclui o exame do pé e radiografias com carga. Outros exames ficam para situações específicas."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O cuidado inicial pode incluir calçados com espaço adequado na frente e medidas para a dor. A cirurgia pode ser considerada quando a dor, a limitação para caminhar ou a dificuldade com calçados permanecem e atrapalham o dia a dia. A indicação depende da avaliação médica e do grau da deformidade."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Página principal: "
          },
          {
            "text": "Joanete em São Paulo",
            "href": "/joanete/"
          },
          {
            "text": "."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20h%C3%A1lux%20valgo%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  },
  {
    "slug": "metatarsalgia",
    "title": "Metatarsalgia",
    "cardExcerpt": "Metatarsalgia envolve dor no antepé, tratada com medicação, calçados adequados ou cirurgia conforme a causa.",
    "seoTitle": "Metatarsalgia - Dr. Fábio Hirata",
    "seoDescription": "Metatarsalgia envolve dor no antepé, tratada com medicação, calçados adequados ou cirurgia conforme a causa.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Metatarsalgia corresponde aos sintomas dolorosos que os pacientes sentem na parte do antepé, principalmente em sua região plantar, na topografia próxima às cabeças dos ossos metatarsais."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Esses sintomas podem ocorrer por diversos fatores. Dentre eles podemos destacar o uso de calçados inadequados, encurtamento da musculatura do tríceps sural, neuroma de Morton, entre outros."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "É importante identificar qual é exatamente a etiologia da dor para dessa maneira realizar o tratamento adequado. O tratamento pode variar: desde o uso de medicações para alívio dos sintomas, adequação de calçados, exercícios de alongamentos até mesmo intervenções cirúrgicas em casos selecionados."
          }
        ]
      }
    ]
  },
  {
    "slug": "neuroma-de-morton",
    "title": "Neuroma de Morton",
    "cardExcerpt": "Neuroma de Morton é um espessamento nervoso, tratado com calçados adequados ou cirurgia se necessário.",
    "seoTitle": "Neuroma de Morton: sintomas e avaliação | Dr. Fábio Hirata",
    "seoDescription": "Espessamento de um nervo do antepé que pode causar dor, formigamento e sensação de choque. Acesse a página principal e agende em São Paulo.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O neuroma de Morton é um espessamento de um nervo interdigital do antepé. A compressão desse nervo pode causar dor na parte da frente do pé e, em algumas pessoas, dormência, formigamento ou sensação de choque."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Os sintomas costumam piorar com calçados apertados e com atividades de impacto. O diagnóstico começa pelo exame clínico. Exames de imagem podem complementar a avaliação em casos selecionados."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O cuidado inicial pode incluir calçados mais adequados, medidas para a dor e redução da sobrecarga no antepé. Se os sintomas permanecem e limitam a caminhada, a cirurgia pode ser discutida em casos selecionados, sempre depois da avaliação médica."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "A página principal, com sintomas e agendamento, está em "
          },
          {
            "text": "Neuroma de Morton",
            "href": "/neuroma-de-morton/"
          },
          {
            "text": "."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20neuroma%20de%20Morton%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  },
  {
    "slug": "pe-reumatoide",
    "title": "Pé Reumatóide",
    "cardExcerpt": "O pé reumatóide, decorrente de artrite, exige diagnóstico precoce e farmacoterapia para evitar cirurgias.",
    "seoTitle": "Pé Reumatóide - Dr. Fábio Hirata",
    "seoDescription": "O pé reumatóide, decorrente de artrite, exige diagnóstico precoce e farmacoterapia para evitar cirurgias.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Quando falamos em Pé Reumatóide nos referimos as alterações decorrentes da inflamação crônica nas articulações dos pés por conta da artrite reumatóide."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "As principais articulações acometidas no pé são as metatarsofalangeanas do hálux e dos dedos menores. Dessa maneira, as alterações que mais vemos no pé reumatóide são o hálux valgo grave com artrose na metatarsofalangeana, dedos em garra com (sub) luxação dos dedos menores e lesão da placa plantar, floating toes, entre outras. Alterações menos comuns mas também presentes são artrose nas articulações do mediopé e retropé."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Uma vez que as alterações anatômicas estão estabelecidas, elas são irreversíveis e podem ser resolvidas apenas com o tratamento cirúrgico caso sejam sintomáticas e refratárias ao tratamento conservador."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Por isso, o tratamento mais eficaz para evitar essas alterações graves é o diagnóstico e a farmacoterapia precoce contra a artrite reumatóide."
          }
        ]
      }
    ]
  },
  {
    "slug": "joanete",
    "title": "Joanete",
    "cardExcerpt": "Ocorre quando o dedão se desvia em direção aos outros dedos, formando uma proeminência na parte interna do pé.",
    "seoTitle": "Joanete: sintomas e quando avaliar | Dr. Fábio Hirata",
    "seoDescription": "Entenda o joanete (hálux valgo) e acesse a página completa para sintomas, tratamento e agendamento em São Paulo.",
    "blocks": [
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "O joanete, também chamado de hálux valgo, ocorre quando o dedão se desvia em direção aos outros dedos e forma uma proeminência na parte interna do pé. Pode haver dor, sensibilidade, dificuldade para usar sapatos fechados e desconforto ao caminhar."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "A página principal reúne os sintomas, os cuidados conservadores e as situações em que a cirurgia pode ser considerada, sempre conforme avaliação médica."
          }
        ]
      },
      {
        "type": "paragraph",
        "segments": [
          {
            "text": "Conteúdo completo: "
          },
          {
            "text": "Joanete em São Paulo",
            "href": "/joanete/"
          },
          {
            "text": ". Nome clínico: "
          },
          {
            "text": "Hálux valgo (joanete)",
            "href": "/tratamentos/halux-valgo-joanete/"
          },
          {
            "text": "."
          }
        ]
      },
      {
        "type": "cta",
        "label": "Agendar avaliação pelo WhatsApp",
        "href": "https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20joanete%20com%20o%20Dr.%20F%C3%A1bio%20Hirata&type=phone_number&app_absent=0"
      }
    ]
  }
];
