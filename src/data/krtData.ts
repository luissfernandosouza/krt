import { GalleryItem, KartSpec, NewsItem, Sponsor, TeamValue } from '../types';

import heroKartImg from '../assets/images/krt_hero_kart_1790034072907.jpg';
import kartShowcaseImg from '../assets/images/krt_kart_showcase_1790034086161.jpg';
import teamLogoImg from '../assets/images/krt_team_logo_1790034099419.jpg';
import podiumWinImg from '../assets/images/krt_podium_win_1790034110388.jpg';

export const KRT_ASSETS = {
  heroKart: 'https://i.postimg.cc/ZRKvRzY3/kartpista.png',
  kartShowcase: kartShowcaseImg,
  teamLogo: 'https://i.postimg.cc/05W94KQp/Chat-GPT-Image-21-de-set-de-2026-21-53-05.png',
  podiumWin: podiumWinImg,
  trackApex: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
  garageTuning: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
  helmetDetail: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
  wheelDetail: 'https://images.unsplash.com/photo-1547744152-14d985cb937f?auto=format&fit=crop&w=1200&q=80',
};

export const KRT_INFO = {
  teamName: 'Kombuca Racing Team',
  abbreviation: 'KRT',
  tagline: 'Velocity, Precision, Competition.',
  kartNumber: '948',
  kartModel: 'Kart Mini R2 2012',
  category: 'F4 (Fórmula 4)',
  preparation: 'Kart preparado para categoria F4',
  foundedYear: '2021',
  homeTrack: 'Kartódromo Internacional',
  email: 'souza.luisf16@gmail.com',
  phone: '+55 (47) 99842-9948',
  instagram: '@kombucaracingteam',
  youtube: '@kombucaracingteam',
  location: 'Santa Catarina, Brasil',
};

export const TEAM_VALUES: TeamValue[] = [
  {
    id: 'precision',
    title: 'Engenharia & Precisão',
    description: 'Cada milímetro do chassi Mini R2 e cada décimo de pressão nos pneus são calibrados com rigor técnico para extrair o limite mecânico.',
    iconName: 'Gauge',
  },
  {
    id: 'passion',
    title: 'Paixão pelo Motorsport',
    description: 'O kartismo corre nas veias. O barulho do motor 4 tempos e a adrenalina da largada são nossa motivação em cada sessão de treinos.',
    iconName: 'Flame',
  },
  {
    id: 'resilience',
    title: 'Espírito Competitivo',
    description: 'Ultrapassagens no limite, adaptação imediata à aderência da pista e busca incansável pelo topo do pódio na categoria F4.',
    iconName: 'Trophy',
  },
  {
    id: 'unity',
    title: 'Trabalho de Equipe',
    description: 'Piloto, mecânica e telemetria sincronizados no box para transformar estratégia em voltas rápidas e vitórias consistentes.',
    iconName: 'Users',
  },
];

export const KART_SPECS: KartSpec[] = [
  {
    category: 'Chassi Base',
    value: 'Kart Mini R2 2012',
    detail: 'Chassi tubular em cromo-molibdênio de 30/32mm, desenvolvido pela consagrada fabricante brasileira Kart Mini para máxima rigidez torcional.',
  },
  {
    category: 'Número de Corrida',
    value: '#948',
    detail: 'Identificação oficial da Kombuca Racing Team nas etapas regionais e nacionais da categoria.',
  },
  {
    category: 'Preparação & Categoria',
    value: 'Categoria F4 (Fórmula 4)',
    detail: 'Motor 4 tempos monocilíndrico equalizado e selado, comando preparado, carburador calibrado e escapamento dimensionado de competição.',
  },
  {
    category: 'Potência Estimada',
    value: '~18-20 cv',
    detail: 'Torque linear imediato em saída de curva com rotação máxima balanceada para confiabilidade mecânica e ultrapassagens limpas.',
  },
  {
    category: 'Sistema de Freio',
    value: 'Disco Ventilado Flutuante Mini',
    detail: 'Pinça hidráulica anodizada com pastilhas sinterizadas de alto atrito, proporcionando frenagens agressivas no apex.',
  },
  {
    category: 'Pneus & Rodas',
    value: 'Slick MG Vermelho / Rodas Alumínio',
    detail: 'Composto balanceado entre aderência térmica rápida e durabilidade em baterias de 20 a 25 voltas.',
  },
  {
    category: 'Telemetria & Dados',
    value: 'Cronometragem Digital & Lap Timer',
    detail: 'Monitoramento de tempos por setor, temperatura de escape e rotações do motor em tempo real.',
  },
  {
    category: 'Peso Conjunto',
    value: '180 kg (Kart + Piloto)',
    detail: 'Lastramento milimétrico distribuído no assento para atingir o peso mínimo regulamentar da categoria F4.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-krt-hero',
    title: '#948 da Kombuca Racing Team',
    category: 'track',
    categoryLabel: 'Pista & Corrida',
    image: 'https://i.postimg.cc/nhjVS17C/1.png',
    aspectRatio: '16:9',
    date: 'Temporada Oficial F4',
    location: 'Kartódromo Internacional',
    caption: 'O kart #948 com a carenagem e preparação oficial da Kombuca Racing Team.',
  },
  {
    id: 'gal-kartcapa2',
    title: 'Em Aceleração Máxima',
    category: 'track',
    categoryLabel: 'Pista & Corrida',
    image: 'https://i.postimg.cc/tT59nv0K/kartcapa2.png',
    aspectRatio: '16:9',
    date: 'Treino Oficial F4',
    location: 'Kartódromo Internacional',
    caption: 'Entrada de curva em alta velocidade e acerto aerodinâmico do kart #948.',
  },
  {
    id: 'gal-kartbox1',
    title: '#948 no Box da KRT',
    category: 'paddock',
    categoryLabel: 'Box & Preparação',
    image: 'https://i.postimg.cc/PrcTD8cj/kartbox1.jpg',
    aspectRatio: '16:9',
    date: 'Ajuste Técnico de Garagem',
    location: 'Paddock KRT',
    caption: 'Inspeção minuciosa, alinhamento do chassi e preparação mecânica nos boxes da Kombuca Racing Team.',
  },
  {
    id: 'gal-kartbox',
    title: 'Preparação Técnica do Kart no Box',
    category: 'paddock',
    categoryLabel: 'Box & Preparação',
    image: 'https://i.postimg.cc/Hxy0HCS1/kartbox.jpg',
    aspectRatio: '16:9',
    date: 'Ajuste e Revisão no Box',
    location: 'Paddock KRT',
    caption: 'Revisão técnica e ajustes finos no box da Kombuca Racing Team.',
  },
  {
    id: 'gal-kartpista',
    title: '#948 na Pista',
    category: 'track',
    categoryLabel: 'Pista & Corrida',
    image: 'https://i.postimg.cc/wBVpQFS8/kartpista.jpg',
    aspectRatio: '16:9',
    date: 'Treinos Oficiais F4',
    location: 'Kartódromo Internacional',
    caption: 'O bólido #948 em ritmo de corrida pelo traçado do Kartódromo Internacional.',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Kombuca Racing Team fecha acerto do Kart Mini R2 #948 para a Categoria F4',
    slug: 'acerto-kart-mini-r2-categoria-f4',
    date: '15 de Março, 2026',
    category: 'Preparação Técnica',
    readTime: '3 min de leitura',
    summary: 'Após três dias intensivos de testes de pista e telemetria, a equipe encontrou o equilíbrio perfeito no chassi 2012 para a abertura da temporada.',
    image: KRT_ASSETS.kartShowcase,
    content: [
      'A preparação do Kart Mini R2 2012 da Kombuca Racing Team (KRT) atingiu um novo patamar técnico nesta semana. Com motor preparado para o exigente regulamento da categoria F4, o bólido #948 registrou tempos constantes entre os líderes nos treinos livres.',
      'O trabalho focou na rigidez da barra de torção dianteira e no balanceamento de caster/camber, permitindo que o kart mantenha velocidade de contorno em curvas de média e alta, sem comprometer a tração na reaceleração.',
      '“Conseguimos uma resposta muito direta de direção e o motor responde com vigor desde as rotações baixas. Estamos prontos para lutar por vitórias”, destacou a equipe técnica da KRT.',
    ],
  },
  {
    id: 'news-2',
    title: 'KRT #948 Conquista Pódio em Etapa Emocionante com Pista Úmida',
    slug: 'podio-etapa-pista-umida',
    date: '28 de Fevereiro, 2026',
    category: 'Resultados de Corrida',
    readTime: '4 min de leitura',
    summary: 'Largando na 6ª posição, a equipe executou estratégia precisa de pressão de pneus e garantiu ultrapassagens decisivas no miolo travado.',
    image: KRT_ASSETS.podiumWin,
    content: [
      'Em uma corrida cheia de reviravoltas climáticas, a Kombuca Racing Team demonstrou frieza e precisão para subir ao pódio na categoria F4.',
      'Com a garoa repentina momentos antes da largada, a escolha da calibragem e a postura agressiva mas controlada do piloto #948 fizeram a diferença volta a volta, escalando o pelotão até receber a bandeira quadriculada no top 3.',
      'O resultado consolida a equipe entre as forças emergentes do kartismo estadual, pontuando com consistência na tabela geral.',
    ],
  },
  {
    id: 'news-3',
    title: 'Abertura do Programa Oficial de Patrocínios e Parcerias KRT 2026/2027',
    slug: 'programa-patrocinios-parcerias-2026',
    date: '10 de Janeiro, 2026',
    category: 'Institucional',
    readTime: '2 min de leitura',
    summary: 'A Kombuca Racing Team lança seu projeto de captação de parceiros com exposição em macacão, carenagem do kart, mídias sociais e ativações exclusivas em dias de pista.',
    image: KRT_ASSETS.heroKart,
    content: [
      'Com um plano estruturado de comunicação e presença em todas as etapas do calendário, a Kombuca Racing Team abre cotas exclusivas para marcas que desejam associar sua imagem à velocidade, tecnologia e superação.',
      'O projeto oferece espaço prioritário na carenagem do Kart #948, painel de boxes, vestuário da equipe, conteúdo digital com alta taxa de engajamento e a possibilidade de experiências corporativas de kart para convidados dos patrocinadores.',
      'Empresas interessadas podem solicitar o mídia kit completo diretamente pela área de contato do site oficial.',
    ],
  },
];

export const SPONSORS_DATA: Sponsor[] = [
  {
    id: 'sp-venassi',
    name: 'Venassi Operações',
    tier: 'Principal',
    logoText: 'VENASSI OPERAÇÕES',
    category: 'Operações & Logística',
  },
  {
    id: 'sp-linhas-tatto',
    name: 'Linhas Tatto',
    tier: 'Official Partner',
    logoText: 'LINHAS TATTO',
    category: 'Tatuagem & Arte Corporal',
  },
  {
    id: 'sp-brunaa-piercer',
    name: 'Brunaa Body Piercer',
    tier: 'Official Partner',
    logoText: 'BRUNAA BODY PIERCER',
    category: 'Body Piercing & Estética Corporal',
  },
  {
    id: 'sp-placeholder',
    name: 'Sua Marca Aqui',
    tier: 'Official Partner',
    logoText: 'SUA MARCA AQUI',
    category: 'Espaço nas Carenagens e Macacão',
    isPlaceholder: true,
  },
];
