/**
 * Curated icon registry.
 *
 * Content modules reference icons by string name; components resolve them
 * through {@link getIcon}. This keeps business content free of component
 * imports and lets us tree-shake only the icons we actually use.
 */

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Award,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  CalendarClock,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Coins,
  Compass,
  CreditCard,
  Eye,
  FileCheck2,
  FileSignature,
  FileSpreadsheet,
  FileText,
  Fingerprint,
  Gauge,
  Globe,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Landmark,
  LayoutGrid,
  LifeBuoy,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  PieChart,
  ReceiptText,
  RefreshCw,
  Rocket,
  ScrollText,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Trophy,
  Users,
  UserCheck,
  Wallet,
  Zap,
} from "lucide-react";

/** Fallback rendered when a name is not present in the registry. */
const FALLBACK: LucideIcon = Sparkles;

const registry = {
  activity: Activity,
  award: Award,
  "badge-check": BadgeCheck,
  "bar-chart": BarChart3,
  briefcase: Briefcase,
  building: Building2,
  calendar: CalendarClock,
  calculator: Calculator,
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  clock: Clock,
  coins: Coins,
  compass: Compass,
  "credit-card": CreditCard,
  eye: Eye,
  "file-check": FileCheck2,
  "file-signature": FileSignature,
  "file-spreadsheet": FileSpreadsheet,
  "file-text": FileText,
  fingerprint: Fingerprint,
  gauge: Gauge,
  globe: Globe,
  graduation: GraduationCap,
  "hand-coins": HandCoins,
  handshake: HeartHandshake,
  landmark: Landmark,
  grid: LayoutGrid,
  lifebuoy: LifeBuoy,
  lightbulb: Lightbulb,
  lock: Lock,
  mail: Mail,
  "map-pin": MapPin,
  messages: MessagesSquare,
  phone: Phone,
  "pie-chart": PieChart,
  receipt: ReceiptText,
  refresh: RefreshCw,
  rocket: Rocket,
  scroll: ScrollText,
  search: Search,
  shield: Shield,
  "shield-check": ShieldCheck,
  "shopping-bag": ShoppingBag,
  sparkles: Sparkles,
  store: Store,
  target: Target,
  trending: TrendingUp,
  trophy: Trophy,
  users: Users,
  "user-check": UserCheck,
  wallet: Wallet,
  zap: Zap,
} as const satisfies Record<string, LucideIcon>;

/** Union of all valid registered icon names. */
export type RegisteredIconName = keyof typeof registry;

/** Resolve an icon name to a Lucide component, falling back gracefully. */
export function getIcon(name: string): LucideIcon {
  return registry[name as RegisteredIconName] ?? FALLBACK;
}

export { registry as iconRegistry };
