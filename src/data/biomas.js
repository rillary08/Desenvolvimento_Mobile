// Dados dos biomas brasileiros e espécies associadas
export const BIOMES = [
  {
    id: 'amazonia',
    name: 'Amazônia',
    image: require('../../assets/biomas/amazonia.jpg'),
    description:
      'A Amazônia ocupa grande parte do norte do Brasil e reúne a maior floresta tropical do país. A região é atravessada por rios extensos, recebe chuvas abundantes e abriga enorme diversidade de plantas e animais. Sua vegetação influencia os ciclos de água e o clima em diferentes partes da América do Sul.',
    region: 'Norte do Brasil',
    climate: 'Equatorial, quente e úmido, com chuvas frequentes.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'onca-pintada',
        name: 'Onça-pintada',
        scientific: 'Panthera onca',
        image: require('../../assets/animais/onca-pintada.jpg'),
        description:
          'A onça-pintada é o maior felino das Américas e tem pelagem amarela com rosetas escuras. É uma predadora de topo, excelente nadadora e pode viver em florestas, áreas alagáveis e outros ambientes com água e cobertura vegetal. A perda de habitat e os conflitos com pessoas são ameaças importantes.',
        diet: 'Carnívora; caça mamíferos, répteis e peixes.',
        habitat: 'Florestas, margens de rios e áreas alagáveis.',
        conservation: 'Quase ameaçada (IUCN, 2016).',
        source: 'IUCN Red List — avaliação global de 2016',
      },
      {
        id: 'boto-cor-de-rosa',
        name: 'Boto-cor-de-rosa',
        scientific: 'Inia geoffrensis',
        image: require('../../assets/animais/boto-cor-de-rosa.jpg'),
        description:
          'O boto-cor-de-rosa é um golfinho de água doce encontrado nas bacias amazônicas. Seu focinho comprido ajuda a capturar peixes entre raízes e galhos submersos, e o pescoço flexível facilita manobras em áreas inundadas. A espécie enfrenta riscos associados à captura acidental, poluição e alterações dos rios.',
        diet: 'Principalmente peixes; também pode consumir crustáceos.',
        habitat: 'Rios, lagos e florestas inundadas da Amazônia.',
        conservation: 'Em perigo (IUCN, 2018).',
        source: 'IUCN Red List — avaliação global de 2018',
      },
    ],
  },
  {
    id: 'cerrado',
    name: 'Cerrado',
    image: require('../../assets/biomas/cerrado.jpg'),
    description:
      'O Cerrado é uma vasta savana tropical do Brasil central, com campos, árvores retorcidas, matas de galeria e veredas. Tem estação seca e estação chuvosa bem marcadas. Suas nascentes alimentam importantes bacias hidrográficas, e muitas plantas possuem adaptações a solos pobres, fogo natural e períodos sem chuva.',
    region: 'Brasil central, sobretudo Centro-Oeste e partes do Sudeste, Norte e Nordeste',
    climate: 'Tropical sazonal, com verão chuvoso e inverno seco.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'lobo-guara',
        name: 'Lobo-guará',
        scientific: 'Chrysocyon brachyurus',
        image: require('../../assets/animais/lobo-guara.jpg'),
        description:
          'O lobo-guará é o maior canídeo da América do Sul. Suas pernas longas ajudam a caminhar pela vegetação alta, e sua dieta inclui frutos, especialmente a lobeira, além de pequenos animais. A espécie vive em áreas abertas e depende de paisagens suficientemente conectadas para buscar alimento e parceiros.',
        diet: 'Onívoro; frutos, pequenos mamíferos, aves e insetos.',
        habitat: 'Cerrados, campos e áreas abertas com vegetação nativa.',
        conservation: 'Quase ameaçado (IUCN, 2015; avaliação precisa atualização).',
        source: 'IUCN Red List — avaliação global de 2015, marcada como precisando de atualização',
      },
      {
        id: 'tamandua-bandeira',
        name: 'Tamanduá-bandeira',
        scientific: 'Myrmecophaga tridactyla',
        image: require('../../assets/animais/tamandua-bandeira.jpg'),
        description:
          'O tamanduá-bandeira tem focinho comprido, língua pegajosa e uma cauda volumosa, características que o ajudam a procurar formigas e cupins. Não possui dentes e usa garras fortes para abrir ninhos. Incêndios, atropelamentos e perda de áreas naturais estão entre os riscos enfrentados pela espécie.',
        diet: 'Formigas e cupins.',
        habitat: 'Savanas, campos, florestas e áreas úmidas.',
        conservation: 'Vulnerável (IUCN, 2024).',
        source: 'IUCN Red List — avaliação global de 2024',
      },
    ],
  },
  {
    id: 'mata-atlantica',
    name: 'Mata Atlântica',
    image: require('../../assets/biomas/mata-atlantica.jpg'),
    description:
      'A Mata Atlântica acompanha grande parte da costa brasileira e também ocorre em áreas interiores. Inclui florestas úmidas, matas de altitude, restingas e manguezais. Embora muito fragmentada por ocupação humana, conserva espécies que não existem naturalmente em outros lugares e protege nascentes importantes para numerosas cidades.',
    region: 'Faixa litorânea do Nordeste ao Sul, com áreas interiores',
    climate: 'Predominantemente tropical úmido; varia com latitude e altitude.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'mico-leao-dourado',
        name: 'Mico-leão-dourado',
        scientific: 'Leontopithecus rosalia',
        image: require('../../assets/animais/mico-leao-dourado.jpg'),
        description:
          'O mico-leão-dourado é um pequeno primata de pelagem alaranjada, endêmico da Mata Atlântica do estado do Rio de Janeiro. Vive em grupos familiares e usa cavidades de árvores para abrigo. A conservação depende da proteção e conexão de fragmentos florestais e de ações de manejo da espécie.',
        diet: 'Frutos, insetos, pequenos vertebrados e néctar.',
        habitat: 'Florestas baixas da Mata Atlântica no Rio de Janeiro.',
        conservation: 'Em perigo (IUCN, 2015; avaliação precisa atualização).',
        source: 'IUCN Red List — avaliação global de 2015, marcada como precisando de atualização',
      },
      {
        id: 'tucano',
        name: 'Tucano-toco',
        scientific: 'Ramphastos toco',
        image: require('../../assets/animais/tucano.jpg'),
        description:
          'O tucano-toco é reconhecido pelo bico grande e colorido, que é leve apesar do tamanho. Alimenta-se principalmente de frutos, mas também consome ovos e pequenos animais. Pode dispersar sementes ao se deslocar entre áreas de alimentação. Ocorre em diferentes paisagens arborizadas da América do Sul.',
        diet: 'Frutos, ovos, insetos e pequenos vertebrados.',
        habitat: 'Matas, bordas florestais e áreas arborizadas abertas.',
        conservation: 'Pouco preocupante (IUCN, 2025).',
        source: 'IUCN Red List — avaliação global de 2025',
      },
    ],
  },
  {
    id: 'caatinga',
    name: 'Caatinga',
    image: require('../../assets/biomas/caatinga.jpg'),
    description:
      'A Caatinga é um bioma exclusivamente brasileiro, predominante no interior do Nordeste. Seu clima é semiárido, com chuvas irregulares e longos períodos secos. Muitas plantas perdem as folhas na estiagem, e animais apresentam adaptações para economizar água e aproveitar os recursos disponíveis após as chuvas.',
    region: 'Interior do Nordeste e norte de Minas Gerais',
    climate: 'Semiárido, quente e com chuvas irregulares.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'ararinha-azul',
        name: 'Ararinha-azul',
        scientific: 'Cyanopsitta spixii',
        image: require('../../assets/animais/ararinha-azul.jpg'),
        description:
          'A ararinha-azul é uma arara nativa do Brasil, associada a florestas secas e arbustais da Caatinga. A captura e a perda de habitat contribuíram para seu desaparecimento na natureza. A espécie é mantida em programas de conservação sob cuidados humanos e está classificada como extinta na natureza pela IUCN.',
        diet: 'Sementes e frutos de plantas nativas.',
        habitat: 'Florestas secas e arbustais do Nordeste brasileiro; atualmente depende de manejo e reintrodução.',
        conservation: 'Extinta na natureza (IUCN, 2019).',
        source: 'IUCN Red List — avaliação global de 2019',
      },
      {
        id: 'tatu-bola',
        name: 'Tatu-bola-da-caatinga',
        scientific: 'Tolypeutes tricinctus',
        image: require('../../assets/animais/tatu-bola.jpg'),
        description:
          'O tatu-bola-da-caatinga é um pequeno tatu brasileiro capaz de enrolar o corpo e fechar a carapaça como defesa. Alimenta-se de insetos e outros invertebrados e utiliza áreas de vegetação nativa para buscar abrigo e alimento. Caça e conversão do habitat ameaçam suas populações.',
        diet: 'Insetos e outros pequenos invertebrados.',
        habitat: 'Caatinga e áreas de Cerrado próximas.',
        conservation: 'Vulnerável (IUCN, 2013; avaliação precisa atualização).',
        source: 'IUCN Red List — avaliação global de 2013, marcada como precisando de atualização',
      },
    ],
  },
  {
    id: 'pantanal',
    name: 'Pantanal',
    image: require('../../assets/biomas/pantanal.jpg'),
    description:
      'O Pantanal é uma grande planície alagável no Centro-Oeste, marcada por cheias e secas sazonais. Rios e áreas inundadas sustentam ambientes variados, como campos, matas e lagoas. A fauna é abundante e acompanha o pulso das águas, que influencia a disponibilidade de alimento e os deslocamentos dos animais.',
    region: 'Mato Grosso e Mato Grosso do Sul',
    climate: 'Tropical continental, com estação chuvosa e período seco.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'jacare-do-pantanal',
        name: 'Jacaré-do-pantanal',
        scientific: 'Caiman yacare',
        image: require('../../assets/animais/jacare-do-pantanal.jpg'),
        description:
          'O jacaré-do-pantanal é um réptil semiaquático que vive em rios, lagoas e áreas inundadas do Centro da América do Sul. Alimenta-se de peixes e outros animais aquáticos. Durante a seca, pode concentrar-se em corpos d’água remanescentes, onde encontra abrigo e alimento.',
        diet: 'Peixes, crustáceos e outros animais aquáticos.',
        habitat: 'Rios, lagoas, baías e áreas alagáveis do Pantanal.',
        conservation: 'Pouco preocupante (IUCN, 2019).',
        source: 'IUCN Red List — avaliação global de 2019',
      },
      {
        id: 'tuiuiu',
        name: 'Tuiuiú',
        scientific: 'Jabiru mycteria',
        image: require('../../assets/animais/tuiuiu.jpg'),
        description:
          'O tuiuiú é uma grande ave de áreas úmidas, símbolo do Pantanal. Tem corpo branco, pescoço preto e uma faixa vermelha na base do pescoço. Constrói ninhos volumosos em árvores e se alimenta em águas rasas, capturando peixes, anfíbios e outros pequenos animais.',
        diet: 'Peixes, anfíbios, répteis e pequenos invertebrados.',
        habitat: 'Brejos, lagoas, margens de rios e campos alagáveis.',
        conservation: 'Pouco preocupante (IUCN, 2019).',
        source: 'IUCN Red List — avaliação global de 2019',
      },
    ],
  },
  {
    id: 'pampa',
    name: 'Pampa',
    image: require('../../assets/biomas/pampa.jpg'),
    description:
      'O Pampa brasileiro ocorre no Rio Grande do Sul e é formado principalmente por campos naturais, com gramíneas, ervas e arbustos. A paisagem aberta abriga espécies adaptadas a áreas campestres e possui grande diversidade de plantas. Agricultura, silvicultura e conversão dos campos alteram esse ambiente.',
    region: 'Sul do Rio Grande do Sul',
    climate: 'Subtropical, com estações do ano bem definidas.',
    territory: 'Consultar mapa oficial do IBGE (edição 2025).',
    animals: [
      {
        id: 'quero-quero',
        name: 'Quero-quero',
        scientific: 'Vanellus chilensis',
        image: require('../../assets/animais/quero-quero.jpg'),
        description:
          'O quero-quero é uma ave comum em campos abertos e áreas úmidas da América do Sul. Possui esporões nas asas e costuma vocalizar quando percebe intrusos perto do ninho. Alimenta-se no solo e se adapta a campos naturais, pastagens e ambientes modificados, embora dependa de locais adequados para nidificar.',
        diet: 'Insetos e outros invertebrados encontrados no solo.',
        habitat: 'Campos, pastagens, margens de lagoas e áreas abertas.',
        conservation: 'Pouco preocupante (IUCN, 2019).',
        source: 'IUCN Red List — avaliação global de 2019',
      },
      {
        id: 'veado-campeiro',
        name: 'Veado-campeiro',
        scientific: 'Ozotoceros bezoarticus',
        image: require('../../assets/animais/veado-campeiro.jpg'),
        description:
          'O veado-campeiro é um cervídeo de áreas abertas que ocorre em campos e savanas da América do Sul. Alimenta-se de plantas e costuma permanecer alerta em paisagens com boa visibilidade. A perda e fragmentação dos campos naturais reduzem áreas adequadas para abrigo, alimentação e deslocamento.',
        diet: 'Gramíneas, folhas e outras plantas.',
        habitat: 'Campos naturais e savanas abertas.',
        conservation: 'Quase ameaçado (IUCN, 2015; avaliação precisa atualização).',
        source: 'IUCN Red List — avaliação global de 2015, marcada como precisando de atualização',
      },
    ],
  },
];

// Lista achatada de todos os animais com o nome do respectivo bioma
export const ALL_ANIMALS = BIOMES.flatMap((biome) =>
  biome.animals.map((animal) => ({ ...animal, biomeName: biome.name })),
);

// Proporções largura/altura das imagens locais
export const IMAGE_ASPECT_RATIOS = {
  amazonia: 1.5,
  cerrado: 1.333,
  'mata-atlantica': 1.493,
  caatinga: 1.778,
  pantanal: 1.486,
  pampa: 1.333,
  'onca-pintada': 1.5,
  'boto-cor-de-rosa': 1.333,
  'lobo-guara': 1.333,
  'tamandua-bandeira': 1.5,
  'mico-leao-dourado': 1.543,
  tucano: 1.5,
  'ararinha-azul': 1.361,
  'tatu-bola': 1.333,
  'jacare-do-pantanal': 1.5,
  tuiuiu: 1,
  'quero-quero': 1.333,
  'veado-campeiro': 1.5,
};
