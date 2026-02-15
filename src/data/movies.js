export const halls = [
  { id: 'hall1', name: 'IMAX зал', rows: 6, cols: 10 },
  { id: 'hall2', name: 'Комфорт зал', rows: 5, cols: 8 },
];

export const movies = [
  {
    id: 'm1',
    title: 'Бенши 2: Атама кез',
    genre: 'Драма',
    duration: 111,
    rating: 8.2,
    ageLimit: '12+',
    poster: 'https://www.kino-teatr.ru/movie/posters/big/7/169167.jpg',
    description:
      'Продолжение истории о семейных традициях и современных вызовах в казахской культуре.',
  },
  {
    id: 'm2',
    title: 'Полчанки',
    genre: 'Боевик',
    duration: 106,
    rating: 7.8,
    ageLimit: '16+',
    poster: 'https://www.kino-teatr.ru/movie/posters/big/5/169765.jpg',
    description:
      'Захватывающий боевик о специальном отряде, который противостоит опасной преступной группировке.',
  },
  {
    id: 'm3',
    title: 'Агент келин',
    genre: 'Комедия',
    duration: 95,
    rating: 7.5,
    ageLimit: '12+',
    poster: 'https://megogo.net/ua/media-posters/kino/agent-kelin-2023.jpg',
    description:
      'Комедия о невестке, которая становится агентом и попадает в невероятные приключения.',
  },
  {
    id: 'm4',
    title: 'Рай под ногами матери 2: Письмо матери',
    genre: 'Драма',
    duration: 105,
    rating: 8.6,
    ageLimit: '12+',
    poster: 'https://www.kino-teatr.ru/movie/posters/big/5/168355.jpg',
    description:
      'Трогательная история о материнской любви, семейных ценностях и поиске смысла жизни.',
  },
  {
    id: 'm5',
    title: 'Татьянакабылу',
    genre: 'Драма',
    duration: 105,
    rating: 7.9,
    ageLimit: '16+',
    poster: 'https://www.kino-teatr.ru/movie/posters/big/4/169684.jpg',
    description:
      'Драматическая история о судьбе женщины в традиционном кыргызском обществе.',
  },
  {
    id: 'm6',
    title: 'Кыял',
    genre: 'Семейный',
    duration: 98,
    rating: 7.7,
    ageLimit: '6+',
    poster: 'https://www.kino-teatr.ru/movie/posters/big/9/168839.jpg',
    description:
      'Добрая семейная история о мечтах, дружбе и преодолении трудностей.',
  },
];

export const showtimes = [
  // Бенши 2: Атама кез
  { id: 's1', movieId: 'm1', hallId: 'hall1', time: '10:00', price: 300 },
  { id: 's2', movieId: 'm1', hallId: 'hall1', time: '10:30', price: 300 },
  { id: 's3', movieId: 'm1', hallId: 'hall2', time: '10:45', price: 350 },
  { id: 's4', movieId: 'm1', hallId: 'hall1', time: '11:00', price: 300 },
  { id: 's5', movieId: 'm1', hallId: 'hall2', time: '12:10', price: 350 },
  
  // Полчанки
  { id: 's6', movieId: 'm2', hallId: 'hall1', time: '10:00', price: 350 },
  { id: 's7', movieId: 'm2', hallId: 'hall2', time: '11:55', price: 400 },
  { id: 's8', movieId: 'm2', hallId: 'hall1', time: '13:50', price: 350 },
  { id: 's9', movieId: 'm2', hallId: 'hall2', time: '15:45', price: 400 },
  { id: 's10', movieId: 'm2', hallId: 'hall1', time: '21:30', price: 350 },
  
  // Агент келин
  { id: 's11', movieId: 'm3', hallId: 'hall1', time: '10:10', price: 300 },
  { id: 's12', movieId: 'm3', hallId: 'hall2', time: '11:55', price: 350 },
  { id: 's13', movieId: 'm3', hallId: 'hall1', time: '13:40', price: 300 },
  { id: 's14', movieId: 'm3', hallId: 'hall2', time: '15:25', price: 350 },
  { id: 's15', movieId: 'm3', hallId: 'hall1', time: '20:40', price: 300 },
  
  // Рай под ногами матери 2
  { id: 's16', movieId: 'm4', hallId: 'hall2', time: '10:40', price: 400 },
  { id: 's17', movieId: 'm4', hallId: 'hall1', time: '12:45', price: 350 },
  { id: 's18', movieId: 'm4', hallId: 'hall2', time: '14:50', price: 400 },
  { id: 's19', movieId: 'm4', hallId: 'hall1', time: '16:55', price: 350 },
  { id: 's20', movieId: 'm4', hallId: 'hall2', time: '19:00', price: 400 },
  
  // Татьянакабылу
  { id: 's21', movieId: 'm5', hallId: 'hall1', time: '10:40', price: 350 },
  { id: 's22', movieId: 'm5', hallId: 'hall2', time: '12:10', price: 400 },
  { id: 's23', movieId: 'm5', hallId: 'hall1', time: '13:45', price: 350 },
  { id: 's24', movieId: 'm5', hallId: 'hall2', time: '15:10', price: 400 },
  { id: 's25', movieId: 'm5', hallId: 'hall1', time: '21:10', price: 350 },
  
  // Кыял
  { id: 's26', movieId: 'm6', hallId: 'hall2', time: '10:55', price: 300 },
  { id: 's27', movieId: 'm6', hallId: 'hall1', time: '12:45', price: 300 },
  { id: 's28', movieId: 'm6', hallId: 'hall2', time: '14:35', price: 350 },
  { id: 's29', movieId: 'm6', hallId: 'hall1', time: '16:25', price: 300 },
  { id: 's30', movieId: 'm6', hallId: 'hall2', time: '21:55', price: 350 },
];

