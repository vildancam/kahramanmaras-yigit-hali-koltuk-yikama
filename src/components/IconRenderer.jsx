import {
  Armchair,
  BedDouble,
  Car,
  CarFront,
  PanelTop,
  ShieldCheck,
  Sparkles,
  WashingMachine,
} from 'lucide-react'

const iconMap = {
  Armchair,
  BedDouble,
  Car,
  CarFront,
  PanelTop,
  ShieldCheck,
  Sparkles,
  WashingMachine,
}

export default function IconRenderer({ name, className = 'h-6 w-6' }) {
  const Icon = iconMap[name] || Sparkles
  return <Icon aria-hidden="true" className={className} strokeWidth={2.1} />
}
