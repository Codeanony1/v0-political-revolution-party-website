import * as LucideIcons from 'lucide-react'
import { LucideProps } from 'lucide-react'
import { ForwardRefExoticComponent, RefAttributes } from 'react'

type IconComponent = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>

const iconMap: Record<string, IconComponent> = {
  // Governance & Politics
  Landmark: LucideIcons.Landmark,
  Vote: LucideIcons.Vote,
  Award: LucideIcons.Award,
  Users: LucideIcons.Users,
  UserCheck: LucideIcons.UserCheck,
  Crown: LucideIcons.Crown,
  Gavel: LucideIcons.Gavel,
  Building2: LucideIcons.Building2,
  Building: LucideIcons.Building,
  
  // Technology & Innovation
  Cpu: LucideIcons.Cpu,
  Monitor: LucideIcons.Monitor,
  Smartphone: LucideIcons.Smartphone,
  Globe: LucideIcons.Globe,
  Wifi: LucideIcons.Wifi,
  Server: LucideIcons.Server,
  
  // Justice & Law
  Scale: LucideIcons.Scale,
  ShieldAlert: LucideIcons.ShieldAlert,
  Shield: LucideIcons.Shield,
  ShieldCheck: LucideIcons.ShieldCheck,
  Ban: LucideIcons.Ban,
  AlertTriangle: LucideIcons.AlertTriangle,
  Lock: LucideIcons.Lock,
  
  // Media & Communication
  Newspaper: LucideIcons.Newspaper,
  Mic: LucideIcons.Mic,
  Video: LucideIcons.Video,
  Camera: LucideIcons.Camera,
  Radio: LucideIcons.Radio,
  Megaphone: LucideIcons.Megaphone,
  
  // Education & Knowledge
  GraduationCap: LucideIcons.GraduationCap,
  BookOpen: LucideIcons.BookOpen,
  BookMarked: LucideIcons.BookMarked,
  School: LucideIcons.School,
  Library: LucideIcons.Library,
  PenTool: LucideIcons.PenTool,
  
  // Health & Wellbeing
  Heart: LucideIcons.Heart,
  HeartPulse: LucideIcons.HeartPulse,
  Stethoscope: LucideIcons.Stethoscope,
  Activity: LucideIcons.Activity,
  Baby: LucideIcons.Baby,
  
  // Industry & Economy
  Factory: LucideIcons.Factory,
  Briefcase: LucideIcons.Briefcase,
  TrendingUp: LucideIcons.TrendingUp,
  BadgeDollarSign: LucideIcons.BadgeDollarSign,
  Receipt: LucideIcons.Receipt,
  
  // Defence & Security
  Rocket: LucideIcons.Rocket,
  Satellite: LucideIcons.Satellite,
  Plane: LucideIcons.Plane,
  Target: LucideIcons.Target,
  Swords: LucideIcons.Swords,
  
  // Environment & Infrastructure
  Leaf: LucideIcons.Leaf,
  TreePine: LucideIcons.TreePine,
  Trash2: LucideIcons.Trash2,
  Recycle: LucideIcons.Recycle,
  TrafficCone: LucideIcons.TrafficCone,
  Route: LucideIcons.Route,
  
  // Tourism & Travel
  MapPin: LucideIcons.MapPin,
  Compass: LucideIcons.Compass,
  Mountain: LucideIcons.Mountain,
  Palmtree: LucideIcons.Palmtree,
  
  // Misc
  CircleOff: LucideIcons.CircleOff,
  ScrollText: LucideIcons.ScrollText,
  FileText: LucideIcons.FileText,
  ClipboardCheck: LucideIcons.ClipboardCheck,
  Handshake: LucideIcons.Handshake,
  Eye: LucideIcons.Eye,
  EyeOff: LucideIcons.EyeOff,
  UserX: LucideIcons.UserX,
  UsersRound: LucideIcons.UsersRound,
  CheckCircle2: LucideIcons.CheckCircle2,
  XCircle: LucideIcons.XCircle,
  Sparkles: LucideIcons.Sparkles,
  Zap: LucideIcons.Zap,
  Star: LucideIcons.Star,
  Flag: LucideIcons.Flag,
  BadgeCheck: LucideIcons.BadgeCheck,
}

interface DynamicIconProps extends LucideProps {
  name: string
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] || LucideIcons.FileText
  return <IconComponent {...props} />
}
