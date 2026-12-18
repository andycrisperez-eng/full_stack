/**
 * Catálogo de prueba generado con IA (Claude).
 *
 * Forma: { id, title, author, price, cover, description, genre, year, format, stock }
 * - format: 'fisico' | 'digital'
 * - stock: unidades disponibles; 0 = agotado
 * - cover: ruta de la portada o null (se dibuja una portada provisional)
 *
 * Portadas descargadas de Open Library (https://openlibrary.org), en public/covers/.
 */
const REVIEW_SAMPLES = [
  { rating: 5, author: 'Carla', text: 'Una lectura que atrapa desde el comienzo' },
  { rating: 4, author: 'Martín', text: 'Muy recomendable para disfrutar con calma' },
  { rating: 5, author: 'Elena', text: 'Me dejó pensando varios días' },
  { rating: 3, author: 'Diego', text: 'Interesante, aunque esperaba otro ritmo' },
  { rating: 4, author: 'Sofía', text: 'Una historia que vale la pena leer' },
  { rating: 5, author: 'Andrés', text: 'Lo volvería a leer sin dudarlo' },
  { rating: 4, author: 'Lucía', text: 'Tiene personajes memorables' },
  { rating: 5, author: 'Mateo', text: 'Superó mis expectativas' },
  { rating: 3, author: 'Valeria', text: 'Tiene momentos muy buenos' },
  { rating: 4, author: 'Pablo', text: 'Una lectura agradable y recomendable' },
  { rating: 5, author: 'Camila', text: 'Un libro al que regresaré' },
  { rating: 4, author: 'Javier', text: 'Me gustó mucho el desarrollo' },
  { rating: 5, author: 'Marina', text: 'Una gran experiencia de lectura' },
  { rating: 3, author: 'Nicolás', text: 'Buen libro, con un comienzo pausado' },
  { rating: 4, author: 'Paula', text: 'Una propuesta muy interesante' },
  { rating: 5, author: 'Gabriel', text: 'Lo recomiendo a otros lectores' },
  { rating: 4, author: 'Isabel', text: 'Disfruté mucho esta historia' },
  { rating: 5, author: 'Tomás', text: 'De mis lecturas favoritas' },
  { rating: 3, author: 'Daniela', text: 'Interesante y con buenos detalles' },
  { rating: 4, author: 'Ricardo', text: 'Una lectura que deja huella' },
]

export const BOOKS = [
  // Novela
  { id: 'b001', releaseDate: '2026-12-01', popularity: 85, title: 'Niebla', author: 'Miguel de Unamuno', price: 12.9, cover: '/covers/b001.jpg', genre: 'Novela', year: 1914, pages: 320, format: 'fisico', stock: 0, description: 'Augusto Pérez, un joven rico y desocupado, se enamora de Eugenia y ve cómo su vida se vuelve confusa. Desesperado, acude a visitar al propio autor de la novela para discutir su destino. Una obra que juega con los límites entre personaje y creador.', reviews: [{ rating: 4, author: 'Ana', text: 'Muy recomendable' }, { rating: 5, author: 'Luis', text: 'Un clásico imprescindible' }] },
  { id: 'b002', releaseDate: '2026-09-20', popularity: 81, title: 'Huasipungo', author: 'Jorge Icaza', price: 16.0, cover: '/covers/b002.jpg', genre: 'Novela', year: 1934, format: 'fisico', stock: 8, description: 'Denuncia de la explotación de los indígenas en los Andes ecuatorianos.' },
  { id: 'b003', releaseDate: '2026-12-05', popularity: 90, title: 'Aura', author: 'Carlos Fuentes', price: 9.99, cover: '/covers/b003.jpg', genre: 'Novela', year: 1962, format: 'digital', stock: 99, description: 'Un joven historiador acepta un trabajo en una casa antigua donde el tiempo parece detenido.' },
  { id: 'b004', releaseDate: '2025-08-12', popularity: 94, title: 'Ficciones', author: 'Jorge Luis Borges', price: 14.5, cover: '/covers/b004.jpg', genre: 'Novela', year: 1944, format: 'fisico', stock: 5, description: 'Cuentos de laberintos, bibliotecas infinitas y espejos que cambiaron la literatura.' },
  { id: 'b005', releaseDate: '2026-12-01', popularity: 98, title: 'Rayuela', author: 'Julio Cortázar', price: 12.9, cover: '/covers/b005.jpg', genre: 'Novela', year: 1963, pages: 600, format: 'fisico', stock: 12, description: 'Horacio Oliveira, un argentino en París, vaga entre tertulias de jazz, discusiones filosóficas y su relación con la Maga. Tras perderla, regresa a Buenos Aires en busca de un sentido que no encuentra. Una novela que puede leerse de principio a fin o saltando capítulos según el tablero de dirección propuesto por el autor.', reviews: [{ rating: 4, author: 'Ana', text: 'Muy recomendable' }, { rating: 5, author: 'Luis', text: 'Un clásico imprescindible' }] },
  { id: 'b006', releaseDate: '2026-11-25', popularity: 100, title: 'Cien años de soledad', author: 'Gabriel García Márquez', price: 19.9, cover: '/covers/b006.jpg', genre: 'Novela', year: 1967, format: 'fisico', stock: 20, description: 'La saga de los Buendía y el pueblo de Macondo.' },
  { id: 'b007', releaseDate: '2026-08-17', popularity: 65, title: 'Pedro Páramo', author: 'Juan Rulfo', price: 10.5, cover: '/covers/b007.jpg', genre: 'Novela', year: 1955, format: 'fisico', stock: 7, description: 'Juan Preciado llega a Comala buscando a su padre y encuentra un pueblo de murmullos.' },
  { id: 'b008', releaseDate: '2025-07-20', popularity: 77, title: 'La casa de los espíritus', author: 'Isabel Allende', price: 18.5, cover: '/covers/b008.jpg', genre: 'Novela', year: 1982, format: 'fisico', stock: 9, description: 'Cuatro generaciones de la familia Trueba en un país sudamericano convulso.' },
  { id: 'b009', releaseDate: '2025-02-22', popularity: 51, title: 'Novela de ajedrez', author: 'Stefan Zweig', price: 8.95, cover: '/covers/b009.jpg', genre: 'Novela', year: 1942, format: 'fisico', stock: 15, description: 'Una partida a bordo de un barco enfrenta al campeón del mundo con un misterioso pasajero.' },
  { id: 'b010', releaseDate: '2024-06-24', popularity: 59, title: 'La novela de Genji', author: 'Murasaki Shikibu', price: 24.0, cover: '/covers/b010.jpg', genre: 'Novela', year: 1008, format: 'fisico', stock: 3, description: 'Clásico de la corte japonesa de Heian, considerado una de las primeras novelas.' },
  { id: 'b011', releaseDate: '2024-06-13', popularity: 83, title: 'Nada', author: 'Carmen Laforet', price: 11.9, cover: '/covers/b011.jpg', genre: 'Novela', year: 1945, format: 'fisico', stock: 6, description: 'Andrea llega a Barcelona para estudiar y se instala en una casa sombría de la calle Aribau.' },
  { id: 'b012', releaseDate: '2025-03-20', popularity: 80, title: 'La sombra del viento', author: 'Carlos Ruiz Zafón', price: 21.9, cover: '/covers/b012.jpg', genre: 'Novela', year: 2001, format: 'digital', stock: 99, description: 'Daniel encuentra un libro en el Cementerio de los Libros Olvidados que cambiará su vida.' },
  { id: 'b013', releaseDate: '2025-10-12', popularity: 95, title: 'El túnel', author: 'Ernesto Sabato', price: 9.5, cover: '/covers/b013.jpg', genre: 'Novela', year: 1948, format: 'fisico', stock: 4, description: 'El pintor Juan Pablo Castel confiesa desde la cárcel el crimen que cometió.' },
  { id: 'b014', releaseDate: '2025-05-09', popularity: 80, title: 'Doña Bárbara', author: 'Rómulo Gallegos', price: 13.9, cover: '/covers/b014.jpg', genre: 'Novela', year: 1929, format: 'fisico', stock: 5, description: 'Civilización contra barbarie en los llanos venezolanos.' },
  { id: 'b015', releaseDate: '2024-08-06', popularity: 91, title: 'La ciudad y los perros', author: 'Mario Vargas Llosa', price: 17.5, cover: '/covers/b015.jpg', genre: 'Novela', year: 1963, format: 'fisico', stock: 10, description: 'La vida de los cadetes del colegio militar Leoncio Prado en Lima.' },
  { id: 'b016', releaseDate: '2024-10-12', popularity: 94, title: 'Como agua para chocolate', author: 'Laura Esquivel', price: 12.0, cover: '/covers/b016.jpg', genre: 'Novela', year: 1989, format: 'digital', stock: 99, description: 'Una historia de amor contada a través de recetas de cocina mexicana.' },

  // Poesía
  { id: 'b017', releaseDate: '2025-08-01', popularity: 93, title: 'Veinte poemas de amor y una canción desesperada', author: 'Pablo Neruda', price: 9.9, cover: '/covers/b017.jpg', genre: 'Poesía', year: 1924, format: 'fisico', stock: 14, description: 'El poemario de amor más leído en lengua española.' },
  { id: 'b018', releaseDate: '2024-10-16', popularity: 82, title: 'Poeta en Nueva York', author: 'Federico García Lorca', price: 11.5, cover: '/covers/b018.jpg', genre: 'Poesía', year: 1940, format: 'fisico', stock: 6, description: 'La visión de Lorca de la gran ciudad moderna durante su estancia en Estados Unidos.' },
  { id: 'b019', releaseDate: '2025-09-21', popularity: 60, title: 'Campos de Castilla', author: 'Antonio Machado', price: 8.5, cover: '/covers/b019.jpg', genre: 'Poesía', year: 1912, format: 'fisico', stock: 11, description: 'Paisaje castellano, memoria y reflexión sobre España.' },
  { id: 'b020', releaseDate: '2026-12-14', popularity: 84, title: 'Desolación', author: 'Gabriela Mistral', price: 10.9, cover: '/covers/b020.jpg', genre: 'Poesía', year: 1922, format: 'fisico', stock: 4, description: 'Primer libro de la Premio Nobel chilena.' },
  { id: 'b021', releaseDate: '2026-09-25', popularity: 52, title: 'Trilce', author: 'César Vallejo', price: 9.2, cover: '/covers/b021.jpg', genre: 'Poesía', year: 1922, format: 'digital', stock: 99, description: 'Un libro que rompió las reglas del lenguaje poético.' },
  { id: 'b022', releaseDate: '2026-02-25', popularity: 97, title: 'Rimas', author: 'Gustavo Adolfo Bécquer', price: 6.9, cover: '/covers/b022.jpg', genre: 'Poesía', year: 1871, format: 'fisico', stock: 18, description: 'Poemas breves sobre el amor, la poesía y la soledad.' },
  { id: 'b023', releaseDate: '2026-09-07', popularity: 73, title: 'Piedra de sol', author: 'Octavio Paz', price: 8.0, cover: '/covers/b023.jpg', genre: 'Poesía', year: 1957, format: 'fisico', stock: 5, description: 'Un poema circular de 584 versos, tantos como días del ciclo de Venus.' },

  // Infantil
  { id: 'b024', releaseDate: '2026-11-29', popularity: 97, title: 'El principito', author: 'Antoine de Saint-Exupéry', price: 9.95, cover: '/covers/b024.jpg', genre: 'Infantil', year: 1943, format: 'fisico', stock: 25, description: 'Un aviador perdido en el desierto conoce a un pequeño príncipe llegado de otro planeta.' },
  { id: 'b025', releaseDate: '2024-06-17', popularity: 88, title: 'Platero y yo', author: 'Juan Ramón Jiménez', price: 8.9, cover: '/covers/b025.jpg', genre: 'Infantil', year: 1914, format: 'fisico', stock: 9, description: 'Las andanzas de un poeta y su burro por Moguer.' },
  { id: 'b026', releaseDate: '2025-08-01', popularity: 88, title: 'Manolito Gafotas', author: 'Elvira Lindo', price: 10.95, cover: '/covers/b026.jpg', genre: 'Infantil', year: 1994, format: 'fisico', stock: 13, description: 'Un niño de Carabanchel cuenta su vida con mucho humor.' },
  { id: 'b027', releaseDate: '2026-01-29', popularity: 58, title: 'La historia interminable', author: 'Michael Ende', price: 18.9, cover: '/covers/b027.jpg', genre: 'Infantil', year: 1979, format: 'fisico', stock: 6, description: 'Bastián lee un libro y acaba dentro del reino de Fantasía.' },
  { id: 'b028', releaseDate: '2025-11-05', popularity: 61, title: 'Matilda', author: 'Roald Dahl', price: 9.9, cover: '/covers/b028.jpg', genre: 'Infantil', year: 1988, format: 'digital', stock: 99, description: 'Una niña muy lectora con poderes especiales se enfrenta a la terrible directora Trunchbull.' },
  { id: 'b029', releaseDate: '2025-12-25', popularity: 67, title: 'Momo', author: 'Michael Ende', price: 12.5, cover: '/covers/b029.jpg', genre: 'Infantil', year: 1973, format: 'fisico', stock: 7, description: 'Una niña lucha contra los hombres grises que roban el tiempo de las personas.' },
  { id: 'b030', releaseDate: '2026-12-08', popularity: 69, title: 'Charlie y la fábrica de chocolate', author: 'Roald Dahl', price: 9.9, cover: '/covers/b030.jpg', genre: 'Infantil', year: 1964, format: 'fisico', stock: 0, description: 'Cinco niños ganan una visita a la fábrica del excéntrico Willy Wonka.' },

  // Ensayo
  { id: 'b031', releaseDate: '2024-11-13', popularity: 77, title: 'El laberinto de la soledad', author: 'Octavio Paz', price: 13.5, cover: '/covers/b031.jpg', genre: 'Ensayo', year: 1950, format: 'fisico', stock: 6, description: 'Una reflexión sobre la identidad mexicana.' },
  { id: 'b032', releaseDate: '2025-03-03', popularity: 49, title: 'Las venas abiertas de América Latina', author: 'Eduardo Galeano', price: 15.9, cover: '/covers/b032.jpg', genre: 'Ensayo', year: 1971, format: 'fisico', stock: 8, description: 'Cinco siglos de saqueo de los recursos del continente.' },
  { id: 'b033', releaseDate: '2026-05-20', popularity: 66, title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', price: 22.9, cover: '/covers/b033.jpg', genre: 'Ensayo', year: 2011, format: 'digital', stock: 99, description: 'Breve historia de la humanidad, desde la Edad de Piedra hasta hoy.' },
  { id: 'b034', releaseDate: '2026-09-16', popularity: 80, title: 'El segundo sexo', author: 'Simone de Beauvoir', price: 19.5, cover: null, genre: 'Ensayo', year: 1949, format: 'fisico', stock: 4, description: 'Obra fundamental del pensamiento feminista.' },
  { id: 'b035', releaseDate: '2025-06-14', popularity: 63, title: 'Una habitación propia', author: 'Virginia Woolf', price: 8.9, cover: '/covers/b035.jpg', genre: 'Ensayo', year: 1929, format: 'fisico', stock: 12, description: 'Para escribir, una mujer necesita dinero y una habitación propia.' },
  { id: 'b036', releaseDate: '2026-02-25', popularity: 74, title: 'La rebelión de las masas', author: 'José Ortega y Gasset', price: 11.0, cover: '/covers/b036.jpg', genre: 'Ensayo', year: 1930, format: 'fisico', stock: 5, description: 'Análisis del hombre-masa y de la sociedad europea de entreguerras.' },

  // Ciencia ficción
  { id: 'b037', releaseDate: '2026-07-25', popularity: 86, title: 'Fahrenheit 451', author: 'Ray Bradbury', price: 10.4, cover: '/covers/b037.jpg', genre: 'Ciencia Ficción', year: 1953, format: 'fisico', stock: 10, description: 'En un futuro donde los libros están prohibidos, un bombero se dedica a quemarlos.' },
  { id: 'b038', releaseDate: '2024-12-26', popularity: 90, title: '1984', author: 'George Orwell', price: 11.95, cover: '/covers/b038.jpg', genre: 'Ciencia Ficción', year: 1949, format: 'fisico', stock: 16, description: 'El Gran Hermano te vigila.' },
  { id: 'b039', releaseDate: '2025-05-04', popularity: 64, title: 'Un mundo feliz', author: 'Aldous Huxley', price: 10.95, cover: '/covers/b039.jpg', genre: 'Ciencia Ficción', year: 1932, format: 'digital', stock: 99, description: 'Una sociedad perfecta basada en el control, el placer y la tecnología.' },
  { id: 'b040', releaseDate: '2026-11-21', popularity: 90, title: 'La invención de Morel', author: 'Adolfo Bioy Casares', price: 9.8, cover: '/covers/b040.jpg', genre: 'Ciencia Ficción', year: 1940, format: 'fisico', stock: 3, description: 'Un fugitivo llega a una isla desierta que no está tan desierta.' },
  { id: 'b041', releaseDate: '2025-12-04', popularity: 68, title: 'Dune', author: 'Frank Herbert', price: 14.9, cover: '/covers/b041.jpg', genre: 'Ciencia Ficción', year: 1965, format: 'fisico', stock: 0, description: 'Paul Atreides en Arrakis, el planeta desierto de la especia.' },
  { id: 'b042', releaseDate: '2025-08-31', popularity: 72, title: 'Crónicas marcianas', author: 'Ray Bradbury', price: 10.4, cover: '/covers/b042.jpg', genre: 'Ciencia Ficción', year: 1950, format: 'fisico', stock: 7, description: 'La colonización de Marte contada en relatos encadenados.' },
  { id: 'b043', releaseDate: '2026-09-15', popularity: 70, title: 'La mano izquierda de la oscuridad', author: 'Ursula K. Le Guin', price: 12.95, cover: '/covers/b043.jpg', genre: 'Ciencia Ficción', year: 1969, format: 'digital', stock: 99, description: 'Un enviado llega a Invierno, un planeta cuyos habitantes no tienen sexo fijo.' },
].map((book, index) => {
  if (book.reviews) return book

  const firstReview = (index * 3) % REVIEW_SAMPLES.length
  const secondReview = (firstReview + 7) % REVIEW_SAMPLES.length

  return {
    ...book,
    reviews: [REVIEW_SAMPLES[firstReview], REVIEW_SAMPLES[secondReview]].map((review) => ({ ...review })),
  }
})
