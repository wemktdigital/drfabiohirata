import consultorio1 from '../assets/images/consultorio-1.webp';
import consultorio2 from '../assets/images/consultorio-2.webp';
import consultorio3 from '../assets/images/consultorio-3.webp';
import consultorio4 from '../assets/images/consultorio-4.webp';
import consultorio5 from '../assets/images/consultorio-5.webp';
import consultorio6 from '../assets/images/consultorio-6.webp';

export const SITE = {
  name: 'Dr. Fábio Hirata',
  fullName: 'Fábio Yuiti Hirata',
  url: 'https://drfabiohirata.com.br',
  defaultTitle:
    'Dr Fábio Hirata - Ortopedista e Traumatologista com especialidade em Pé e Tornozelo em São Paulo - Dr. Fábio Hirata',
  defaultDescription:
    'Dr. Fábio Hirata (CRM: 168367 | RQE: 81071) – Médico Ortopedista e Traumatologista especialista em Cirurgia do Pé e Tornozelo em São Paulo.',
  gtmId: import.meta.env.PUBLIC_GTM_ID || 'GTM-K2D95TB4',
  secondaryGtmId: 'GTM-MSNV8Z9X',
  doctor: {
    name: 'Dr. Fábio Hirata',
    fullName: 'Fábio Yuiti Hirata',
    specialty: 'Ortopedia e Traumatologia',
    crm: '168367',
    rqe: '81071',
    crmRqeLine: '• CRM: 168367 • RQE: 81071.',
    phoneDisplay: '(11) 97696-6786',
    phoneHref: 'tel:+5511976966786',
    whatsappDigits: '5511976966786',
    whatsappMessage:
      'Olá, gostaria de saber mais sobre os serviços do Dr. Fábio Hirata',
    whatsappUrl:
      'https://api.whatsapp.com/send/?phone=5511976966786&text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+servi%C3%A7os+do+Dr.+F%C3%A1bio+Hirata&type=phone_number&app_absent=0',
    whatsappWaMe:
      'https://wa.me/5511976966786?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+os+servi%C3%A7os+do+Dr.+F%C3%A1bio+Hirata',
    email: 'contato@drfabiohirata.com.br',
    instagramUrl: 'https://www.instagram.com/drfabiohirata/',
    youtubeUrl: 'https://www.youtube.com/user/fyhaaaoc97',
    address: {
      full: 'Avenida Santo Amaro 1047 conjunto 806 Vila Nova Conceição, São Paulo.',
      street: 'Avenida Santo Amaro 1047, conjunto 806 - Vila Nova Conceição',
      city: 'São Paulo',
      state: 'SP',
      postalCode: '04505-001',
      country: 'BR',
    },
    hours: 'Segunda a sexta das 8h às 20h, sábados das 8h às 14h',
    mapsUrl: 'https://maps.app.goo.gl/A2spSQSVPGxXiCkv9',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Dr.%20Fabio%20Hirata%20%E2%80%93%20Ortopedia%20e%20Traumatologia&t=m&z=15&output=embed&iwloc=near',
    googleReviewsUrl:
      'https://www.google.com/maps/place/Dr.+F%C3%A1bio+Hirata+%E2%80%93+Ortopedista+Especialista+em+P%C3%A9+e+Tornozelo/@-23.5849941,-46.6748925,15z/data=!4m8!3m7!1s0x94ce5a2e035ebc5f:0x22e9d8b7d694f142!8m2!3d-23.5849941!4d-46.6748925!9m1!1b1!16s%2Fg%2F11j3x0v_5b?entry=ttu',
    rating: '5.0',
    reviewsCount: 245,
  },
  ethicsNotice:
    'Este site segue as determinações do Código de Ética Médica (Resolução CFM nº 2.336/2023). Se você observou algum item que não esteja conforme o regulamento, por favor, entre em contato para informar o problema.',
  copyright:
    'Dr. Fábio Hirata – Ortopedista e Traumatologista com especialidade em Pé e Tornozelo em São Paulo. Todos os direitos reservados.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Formação', href: '/#formacao' },
  { label: 'Patologias', href: '/#patologias' },
  { label: 'Consultório', href: '/#consultorio' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contato', href: '/#contato' },
] as const;

export const FORMACAO_BULLETS = [
  '• CRM: 168367 • RQE: 81071.',
  '• Médico ortopedista especialista em Cirurgia do Pé e Tornozelo pelo Instituto de Ortopedia e Traumatologia da Faculdade de Medicina da Universidade de São Paulo.',
  '• Formado pela Faculdade de Medicina da Universidade de São Paulo.',
  '• Residência médica em Ortopedia e Traumatologia pelo Instituto de Ortopedia e Traumatologia do Hospital das Clínicas da Faculdade de Medicina de São Paulo – IOT HCFMUSP.',
  '• Durante a residência médica, o Dr Fábio Hirata foi reconhecido pelo seu desempenho acadêmico durante os três anos de ortopedia.',
  '• Médico preceptor do Instituto de Ortopedia e Traumatologia do Hospital das Clínicas da Faculdade de Medicina de São Paulo – IOT HCFMUSP de 2018 até o início de 2020.',
  '• Médico assistente do Hospital Universitário da Universidade de São Paulo durante o ano de 2020.',
  '• Membro Titular da Sociedade Brasileira de Ortopedia e Traumatologia (SBOT).',
  '• Membro Titular da Sociedade Brasileira de Cirurgia do Pé e Tornozelo (ABTpé).',
] as const;

export const DIFERENCIAIS = [
  {
    title: 'Atendimento humanizado e individualizado',
    description:
      'Com foco no Pé e Tornozelo, entendendo a real necessidade do paciente e procurando a melhor solução para sanar os problemas.',
  },
  {
    title: 'O paciente é a prioridade sempre',
    description:
      'Estamos a serviço do paciente para que sempre se sinta acolhido.',
  },
  {
    title: 'Alta capacidade técnica com alta taxa de resolução',
    description:
      'Alta capacidade técnica com alta taxa de resolução, seja o tratamento conservador ou cirúrgico.',
  },
  {
    title: 'Disponibilidade',
    description:
      'Sempre está disponível a seus pacientes para tirar dúvidas e tentar solucionar os problemas no momento em que é requisitado.',
  },
] as const;

export const CLINIC_PHOTOS = [
  { src: consultorio1, alt: 'Recepção e ambiente do consultório do Dr. Fábio Hirata em São Paulo' },
  { src: consultorio2, alt: 'Sala de atendimento ortopédico do Dr. Fábio Hirata na Vila Nova Conceição' },
  { src: consultorio3, alt: 'Estrutura preparada para avaliação de pé e tornozelo' },
  { src: consultorio4, alt: 'Consultório médico na Avenida Santo Amaro em São Paulo' },
  { src: consultorio5, alt: 'Espaço acolhedor para espera de pacientes' },
  { src: consultorio6, alt: 'Detalhe da estrutura do consultório do Dr. Fábio Hirata' },
] as const;

export const BLOG_CATEGORIES = [
  { slug: 'uncategorized', name: 'Artigos Gerais' },
  { slug: 'fascite-plantar', name: 'Fascite plantar' },
  { slug: 'pe-plano-pe-chato', name: 'Pé plano - Pé chato' },
  { slug: 'entorse-de-tornozelo-entorse-no-pe', name: 'Entorse de tornozelo - Entorse no pé' },
  { slug: 'eletroneuromiografia', name: 'Eletroneuromiografia' },
] as const;
