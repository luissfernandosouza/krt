import { GalleryItem, Sponsor } from '../types';

export const KRT_ASSETS = {
  heroKart: 'https://i.postimg.cc/ZRKvRzY3/kartpista.png',
  teamLogo: 'https://i.postimg.cc/05W94KQp/Chat-GPT-Image-21-de-set-de-2026-21-53-05.png',
};

export const KRT_INFO = {
  teamName: 'Kombuca Racing Team',
  abbreviation: 'KRT',
  tagline: 'Velocity, Precision, Competition.',
  kartNumber: '948',
  email: 'souza.luisf16@gmail.com',
  instagram: '@kombucaracingteam',
  location: 'Pouso Redondo – SC, Brasil',
};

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
