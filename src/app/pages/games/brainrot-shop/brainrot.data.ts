export type Rareza = 'comun' | 'rara' | 'epica' | 'legendaria';

export interface Brainrot {
  id: number;
  nombre: string;
  imagen: string;
  rareza: Rareza;
  costo: number;
  puntos: number;  
  estrellas: 1 | 2 | 3;
}
export interface BrainrotTablero {
  uid: string;
  brainrot: Brainrot;
  estrellas: 1 | 2 | 3;
}

export const MULTIPLICADORES_ESTRELLAS: Record<1 | 2 | 3, number> = {
  1: 1.0,
  2: 2.5,
  3: 5.0,
};

export const PROBABILIDADES: Record<Rareza, number> = {
  comun:      0.55,
  rara:       0.30,
  epica:      0.12,
  legendaria: 0.03,
};

export const BRAINROTS: Brainrot[] = [
  // COMUNES — costo 4, puntos 10
  { id: 1,  nombre: 'Noobini Pizzanini',          imagen: 'brainrots/Noobini Pizzanini.png',          rareza: 'comun',      costo: 4,  puntos: 10, estrellas: 1 },
  { id: 6,  nombre: 'Boneca Ambalabu',             imagen: 'brainrots/Boneca Ambalabu.png',            rareza: 'comun',      costo: 4,  puntos: 10, estrellas: 1 },
  { id: 7,  nombre: 'Cooki and Milki',             imagen: 'brainrots/Cooki and Milki.png',            rareza: 'comun',      costo: 4,  puntos: 10, estrellas: 1 },
  { id: 11, nombre: 'Brr Brr Patapim',            imagen: 'brainrots/Brr Brr Patapim.png',            rareza: 'comun',      costo: 4,  puntos: 10, estrellas: 1 },

  // RARAS — costo 6, puntos     20
  { id: 2,  nombre: 'Tralalero Tralala',           imagen: 'brainrots/Tralalero Tralala.png',          rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 3,  nombre: 'Lirili Larila',               imagen: 'brainrots/Lirili Larila.png',              rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 4,  nombre: 'Trippi Troppi',               imagen: 'brainrots/Trippi Troppi.png',              rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 5,  nombre: 'Ballerina Cappuccina',        imagen: 'brainrots/Ballerina Cappuccina.png',       rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 8,  nombre: 'Burguro and Fryuro',          imagen: 'brainrots/Burguro and Fryuro.png',         rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 12, nombre: 'Chimpanzini Bananini',        imagen: 'brainrots/Chimpanzini Bananini.png',       rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 16, nombre: 'Frigo Camelo',                imagen: 'brainrots/Frigo Camelo.png',               rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },
  { id: 26, nombre: 'Cappuccino Assassino',        imagen: 'brainrots/Cappuccino Assassino.png',       rareza: 'rara',       costo: 6,  puntos: 20, estrellas: 1 },

  // EPICAS — costo 8, puntos 35
  { id: 13, nombre: 'Hydra Bunny',                 imagen: 'brainrots/Hydra Bunny.png',                rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 14, nombre: 'Bombardiro Crocodilo',        imagen: 'brainrots/Bombardiro Crocodilo.png',       rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 15, nombre: 'Love Love Bear',              imagen: 'brainrots/Love Love Bear.png',             rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 23, nombre: 'Tung Tung Tung Sahur',        imagen: 'brainrots/Tung Tung Tung Sahur.png',      rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 24, nombre: 'La Vacca Saturno Saturnita',  imagen: 'brainrots/La Vacca Saturno Saturnita.png', rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 25, nombre: 'Nuclearo Dinossauro',         imagen: 'brainrots/Nuclearo Dinossauro.png',        rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 27, nombre: 'Bombombini Gusini',           imagen: 'brainrots/Bombombini Gusini.png',          rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },
  { id: 28, nombre: 'Matteo',                      imagen: 'brainrots/Matteo.png',                     rareza: 'epica',      costo: 8,  puntos: 35, estrellas: 1 },

  // LEGENDARIAS — costo 12, puntos 60
  { id: 17, nombre: 'Strawberry Elephant',         imagen: 'brainrots/Strawberry Elephant.png',        rareza: 'legendaria', costo: 12, puntos: 60, estrellas: 1 },
  { id: 18, nombre: 'Dragon Cannelloni',           imagen: 'brainrots/Dragon Cannelloni.png',          rareza: 'legendaria', costo: 12, puntos: 60, estrellas: 1 },
  { id: 20, nombre: 'Griffin',                     imagen: 'brainrots/Griffin.png',                    rareza: 'legendaria', costo: 12, puntos: 60, estrellas: 1 },
];