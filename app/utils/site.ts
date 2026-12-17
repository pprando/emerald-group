export interface NavItem {
  label: string
  anchor: string
}

export interface Company {
  id: 'health' | 'systems'
  name: 'Emerald Health' | 'Emerald Systems'
  segment: 'HEALTH TECHNOLOGY' | 'SOFTWARE ENGINEERING'
  title: string
  description: string
  areas: string[]
  message: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', anchor: '#inicio' },
  { label: 'O Grupo', anchor: '#o-grupo' },
  { label: 'Empresas', anchor: '#empresas' },
  { label: 'Atuação', anchor: '#atuacao' },
  { label: 'Visão', anchor: '#visao' },
  { label: 'Contato', anchor: '#contato' }
]

export const HERO = {
  kicker: 'TECHNOLOGY GROUP',
  title: 'Construindo negócios. Desenvolvendo tecnologia.',
  description: 'Um grupo de tecnologia dedicado ao desenvolvimento de soluções digitais e à construção de negócios tecnológicos.',
  complementary: 'Reunimos empresas especializadas para transformar conhecimento, tecnologia e visão estratégica em soluções que impulsionam diferentes setores.'
}

export const GROUP_PRESENTATION = {
  title: 'Mais do que desenvolver tecnologia, construímos negócios.',
  paragraphs: [
    'A Emerald Group é uma estrutura empresarial voltada ao desenvolvimento e à incorporação de negócios tecnológicos.',
    'Nosso modelo reúne empresas com especializações distintas, permitindo atuar em diferentes mercados por meio de soluções próprias, engenharia de software e desenvolvimento de plataformas digitais.',
    'Cada empresa possui sua identidade e área de atuação, compartilhando uma mesma visão: utilizar a tecnologia como instrumento de transformação e crescimento.'
  ],
  highlight: 'Tecnologia como fundamento. Negócios como construção.'
}

export const COMPANIES: Company[] = [
  {
    id: 'health',
    name: 'Emerald Health',
    segment: 'HEALTH TECHNOLOGY',
    title: 'Tecnologia para transformar a gestão em saúde.',
    description: 'A Emerald Health é especializada no desenvolvimento de soluções tecnológicas para o setor de saúde.\n\nAtua na construção de plataformas e sistemas voltados à gestão de informações, organização de processos e inteligência em saúde, contribuindo para a modernização de instituições e serviços.',
    areas: [
      'Sistemas de gestão em saúde',
      'Prontuário eletrônico do paciente',
      'Plataformas para clínicas e instituições de saúde',
      'Inteligência e indicadores em saúde',
      'Gestão de informações e processos assistenciais'
    ],
    message: 'Tecnologia aplicada à saúde, com foco em gestão, inteligência e evolução.'
  },
  {
    id: 'systems',
    name: 'Emerald Systems',
    segment: 'SOFTWARE ENGINEERING',
    title: 'Engenharia de software para desafios complexos.',
    description: 'A Emerald Systems é especializada em engenharia de software e desenvolvimento de soluções tecnológicas empresariais.\n\nAtua na construção de sistemas, plataformas e aplicações personalizadas, desenvolvidos para atender necessidades específicas de negócios e operações de diferentes setores.',
    areas: [
      'Engenharia de software',
      'Sistemas empresariais',
      'Plataformas digitais',
      'Desenvolvimento de aplicações personalizadas',
      'Integração e automação de processos',
      'Arquitetura e infraestrutura de software'
    ],
    message: 'Engenharia, tecnologia e capacidade de execução para desenvolver soluções consistentes.'
  }
]

export const CAPABILITIES_SECTION = {
  title: 'Diferentes especializações. Uma mesma visão de desenvolvimento.',
  description: 'Nossa estrutura reúne competências em tecnologia, engenharia e desenvolvimento de soluções digitais, permitindo construir negócios e plataformas alinhados às necessidades de diferentes mercados.'
}

export const CAPABILITIES = [
  { title: 'Desenvolvimento de plataformas', description: 'Construção de plataformas digitais e sistemas preparados para atender operações e necessidades específicas.' },
  { title: 'Engenharia de software', description: 'Arquitetura, desenvolvimento e evolução de soluções tecnológicas de diferentes níveis de complexidade.' },
  { title: 'Tecnologia aplicada a setores', description: 'Desenvolvimento de soluções especializadas para mercados que exigem conhecimento e processos próprios.' },
  { title: 'Inteligência e gestão de dados', description: 'Organização, processamento e visualização de informações para apoiar a gestão e a tomada de decisões.' },
  { title: 'Integração e automação', description: 'Conexão de sistemas e desenvolvimento de processos tecnológicos que ampliam a eficiência operacional.' }
]

export const VISION = {
  title: 'O futuro não é apenas acompanhado. É construído.',
  paragraphs: [
    'Acreditamos que a tecnologia possui um papel fundamental na transformação dos mercados e na construção de novos negócios.',
    'Nossa visão é desenvolver uma estrutura capaz de reunir conhecimento, identificar oportunidades e impulsionar empresas que utilizem a tecnologia para criar soluções relevantes.',
    'Mais do que acompanhar a evolução tecnológica, buscamos participar ativamente da construção do que vem pela frente.'
  ],
  highlight: 'Construir hoje as estruturas que impulsionarão os negócios de amanhã.'
}

export const CONTACT = {
  title: 'Vamos construir algo relevante.',
  description: 'Entre em contato com a Emerald Group para conhecer nossa estrutura, nossas empresas e nossas possibilidades de desenvolvimento tecnológico.',
  // PROVISÓRIO: substituir pelo e-mail institucional oficial quando fornecido.
  email: 'contato@emeraldgroup.com.br'
}

export const FOOTER = {
  signature: 'TECHNOLOGY GROUP',
  description: 'Um grupo de tecnologia dedicado ao desenvolvimento de soluções digitais e à construção de negócios tecnológicos.'
}
