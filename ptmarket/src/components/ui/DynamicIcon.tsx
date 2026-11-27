import {
  Award,
  BarChart3,
  Building2,
  CreditCard,
  FileCheck2,
  Globe,
  Landmark,
  Layers,
  LockKeyhole,
  Percent,
  QrCode,
  ShieldCheck,
  Store,
  Truck,
  Zap,
} from 'lucide-react'

const ICON_MAP = {
  award: Award,
  barChart: BarChart3,
  building: Building2,
  creditCard: CreditCard,
  fileCheck: FileCheck2,
  globe: Globe,
  landmark: Landmark,
  layers: Layers,
  lock: LockKeyhole,
  percent: Percent,
  qrCode: QrCode,
  shield: ShieldCheck,
  store: Store,
  truck: Truck,
  zap: Zap,
} as const

export type IconName = keyof typeof ICON_MAP

export function DynamicIcon({
  name,
  className = 'h-5 w-5',
}: {
  name?: string | null
  className?: string
}) {
  const Icon = (name && name in ICON_MAP ? ICON_MAP[name as IconName] : ShieldCheck) || ShieldCheck
  return <Icon className={className} aria-hidden="true" />
}
