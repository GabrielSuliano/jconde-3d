import { siInstagram, siWhatsapp } from 'simple-icons'

/** Ícones oficiais (Simple Icons, CC0) do WhatsApp e do Instagram. */
function IconeMarca({ path, className = 'icone-marca', ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" {...props}>
      <path d={path} />
    </svg>
  )
}

export const IconeWhatsApp = (props) => <IconeMarca path={siWhatsapp.path} {...props} />
export const IconeInstagram = (props) => <IconeMarca path={siInstagram.path} {...props} />
