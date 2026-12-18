/**
 * Botones de "Explora por género".
 * "Libros Digitales" no es un género: filtra por formato.
 */
export const GENRES = [
  { id: 'novela', label: 'Novela', matches: (book) => book.genre === 'Novela' },
  { id: 'poesia', label: 'Poesía', matches: (book) => book.genre === 'Poesía' },
  { id: 'infantil', label: 'Infantil', matches: (book) => book.genre === 'Infantil' },
  { id: 'ensayo', label: 'Ensayo', matches: (book) => book.genre === 'Ensayo' },
  { id: 'ciencia-ficcion', label: 'Ciencia Ficción', matches: (book) => book.genre === 'Ciencia Ficción' },
  { id: 'digital', label: 'Libros Digitales', matches: (book) => book.format === 'digital' },
]
