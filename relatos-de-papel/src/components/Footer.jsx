const LINKS = ['Ayuda y soporte', 'Política de envíos y cancelación', 'Accesibilidad']

export function Footer() {
  return (
    <footer className="bg-muted font-sans text-foreground">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-end gap-x-3 gap-y-1 px-4 py-2 text-sm sm:px-7">
        {LINKS.map((label, index) => (
          <li key={label} className="flex items-center gap-3">
            {index > 0 && <span aria-hidden="true">·</span>}
            {label}
          </li>
        ))}
      </ul>
    </footer>
  )
}

// Las páginas de acceso (Login, Register, ForgotPassword) lo importan por defecto
export default Footer
