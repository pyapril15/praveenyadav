import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Construction,
  ExternalLink,
  Eye,
  EyeOff,
  Github,
  Image as ImageIcon,
  KeyRound,
  Linkedin,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Menu,
  RotateCcw,
  ShieldCheck,
  User,
  X,
} from "lucide-react"

interface IconProps {
  size?: number
  className?: string
  strokeWidth?: number
}

export function LinkedInIcon({ size = 18, className, strokeWidth = 1.8 }: IconProps) {
  return <Linkedin size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function GitHubIcon({ size = 18, className, strokeWidth = 1.8 }: IconProps) {
  return <Github size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function MailIcon({ size = 18, className, strokeWidth = 1.8 }: IconProps) {
  return <Mail size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function MapPinIcon({ size = 16, className, strokeWidth = 1.8 }: IconProps) {
  return <MapPin size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Construction,
  ExternalLink,
  Eye,
  EyeOff,
  ImageIcon,
  KeyRound,
  Loader2,
  LogOut,
  Menu,
  RotateCcw,
  ShieldCheck,
  User,
  X,
}
