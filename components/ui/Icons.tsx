import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Construction,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  RotateCcw,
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
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Construction,
  ExternalLink,
  ImageIcon,
  Menu,
  RotateCcw,
  X,
}
