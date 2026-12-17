import { useState } from 'react'

const PALETTE = ['#e7d8c9', '#d6e2d3', '#d5dbe8', '#ead3d3', '#e4dcef', '#efe3c4']

/**
 * Portada del libro. Si `cover` es null o la imagen no carga,
 * dibuja una portada provisional con el título y el autor.
 */
export function BookCover({ book, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (book.cover && !failed) {
    return (
      <img
        src={book.cover}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className={`aspect-[2/3] w-full bg-muted object-cover ${className}`}
      />
    )
  }

  const color = PALETTE[Number(book.id.replace(/\D/g, '')) % PALETTE.length]

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: color }}
      className={`flex aspect-[2/3] w-full flex-col justify-between p-4 text-foreground/80 ${className}`}
    >
      <span className="line-clamp-4 font-semibold text-balance italic">{book.title}</span>
      <span className="text-xs">{book.author}</span>
    </div>
  )
}
