import * as LucideIcons from 'lucide-react'
import { LucideProps } from 'lucide-react'
import { ForwardRefExoticComponent, RefAttributes } from 'react'

type IconComponent = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>

const iconMap: Record<string, IconComponent> = {
  Landmark: LucideIcons.Landmark,
  Cpu: LucideIcons.Cpu,
  Scale: LucideIcons.Scale,
  Newspaper: LucideIcons.Newspaper,
  Vote: LucideIcons.Vote,
  Award: LucideIcons.Award,
  ShieldAlert: LucideIcons.ShieldAlert,
  Users: LucideIcons.Users,
  GraduationCap: LucideIcons.GraduationCap,
  Leaf: LucideIcons.Leaf,
  Camera: LucideIcons.Camera,
  Factory: LucideIcons.Factory,
  Ban: LucideIcons.Ban,
  Baby: LucideIcons.Baby,
  Globe: LucideIcons.Globe,
  Building2: LucideIcons.Building2,
  Plane: LucideIcons.Plane,
  Shield: LucideIcons.Shield,
  BookOpen: LucideIcons.BookOpen,
  Rocket: LucideIcons.Rocket,
  Satellite: LucideIcons.Satellite,
  Heart: LucideIcons.Heart,
  Briefcase: LucideIcons.Briefcase,
  Video: LucideIcons.Video,
  BookMarked: LucideIcons.BookMarked,
  CircleOff: LucideIcons.CircleOff,
  ScrollText: LucideIcons.ScrollText,
  Mic: LucideIcons.Mic,
  FileText: LucideIcons.FileText,
}

interface DynamicIconProps extends LucideProps {
  name: string
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] || LucideIcons.FileText
  return <IconComponent {...props} />
}
