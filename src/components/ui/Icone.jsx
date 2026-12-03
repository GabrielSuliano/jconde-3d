import {
  Box,
  Gift,
  House,
  Layers,
  MessageCircleMore,
  PackageCheck,
  Settings,
  ShieldCheck,
  Target,
  Zap,
} from 'lucide-react'

/** Ícones usados pelos arquivos de dados (src/data). Inclua aqui novos ícones quando necessário. */
const mapa = { Box, Gift, House, Layers, MessageCircleMore, PackageCheck, Settings, ShieldCheck, Target, Zap }

export default function Icone({ nome, ...props }) {
  const Componente = mapa[nome] ?? Box
  return <Componente aria-hidden="true" focusable="false" {...props} />
}
