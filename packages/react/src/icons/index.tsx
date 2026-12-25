import type React from "react";
import type { LucideIcon } from "lucide-react";
import {
  UserPlus, Ticket, Upload, Handshake, Newspaper, Trophy,
  Users, GraduationCap, MessageCircle, Globe, School, Sparkles,
  Goal, Target, Gem, Code2, PenLine, Lightbulb, Wrench, Megaphone, Rocket,
  Image, Monitor, AlertTriangle, Moon, Sun, ArrowLeft, Check,
  FileText, CheckCircle2, XCircle, Type, Ruler, Layers, MousePointerClick,
  Table, Bell, CircleDot, Info, X, Search, Quote, List, ListOrdered, Undo2, Redo2,
  IdCard, Building2, Briefcase,
  Mail, Phone, Calendar, MapPin, Home, User, Lock, Unlock, Eye, EyeOff, Download,
  Star, Heart, Clock, File, Folder, Link, ExternalLink, Trash2, Pencil, Plus, Minus,
  ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Filter, Settings, Sliders,
  Tag, Award, Book, Camera, Video, Mic, Play, Pause, Send, Share2, Printer,
  CreditCard, Gift, Flame, Zap, Cloud, Database, Server, Terminal,
  GitBranch, GitCommit, Github, Linkedin, Youtube, Slack, Figma,
  Chrome, Apple, Plane, Map, Calculator, BarChart3, PieChart as PieChartIcon,
  Activity, Shield, Key, LogIn, LogOut, RefreshCw, Save, Copy,
} from "lucide-react";

export interface IconMap {
  [key: string]: LucideIcon;
}

// `satisfies` بدل الوصف بالنوع: يحفظ المفاتيح كنصوص حرفية فيصبح IconName
// اتحادًا للأسماء المعروفة (بدل string | number من فهرس IconMap).
export const iconMap = {
  "user-plus": UserPlus,
  "ticket": Ticket,
  "upload": Upload,
  "handshake": Handshake,
  "newspaper": Newspaper,
  "trophy": Trophy,
  "users": Users,
  "graduation-cap": GraduationCap,
  "message-circle": MessageCircle,
  "globe": Globe,
  "school": School,
  "sparkles": Sparkles,
  "goal": Goal,
  "target": Target,
  "gem": Gem,
  "code2": Code2,
  "pen-line": PenLine,
  "lightbulb": Lightbulb,
  "wrench": Wrench,
  "megaphone": Megaphone,
  "rocket": Rocket,
  "image": Image,
  "monitor": Monitor,
  "alert-triangle": AlertTriangle,
  "moon": Moon,
  "sun": Sun,
  "arrow-left": ArrowLeft,
  "check": Check,
  "file-text": FileText,
  "id-card": IdCard,
  "building": Building2,
  "briefcase": Briefcase,
  "check-circle-2": CheckCircle2,
  "x-circle": XCircle,
  "type": Type,
  "ruler": Ruler,
  "layers": Layers,
  "mouse-pointer-click": MousePointerClick,
  "table": Table,
  "bell": Bell,
  "circle-dot": CircleDot,
  "info": Info,
  "x": X,
  "quote": Quote,
  "list": List,
  "list-ordered": ListOrdered,
  "undo": Undo2,
  "redo": Redo2,
  "search": Search,
  "mail": Mail,
  "phone": Phone,
  "calendar": Calendar,
  "map-pin": MapPin,
  "home": Home,
  "user": User,
  "lock": Lock,
  "unlock": Unlock,
  "eye": Eye,
  "eye-off": EyeOff,
  "download": Download,
  "star": Star,
  "heart": Heart,
  "clock": Clock,
  "file": File,
  "folder": Folder,
  "link": Link,
  "external-link": ExternalLink,
  "trash": Trash2,
  "pencil": Pencil,
  "plus": Plus,
  "minus": Minus,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  "filter": Filter,
  "settings": Settings,
  "sliders": Sliders,
  "tag": Tag,
  "award": Award,
  "book": Book,
  "camera": Camera,
  "video": Video,
  "mic": Mic,
  "play": Play,
  "pause": Pause,
  "send": Send,
  "share": Share2,
  "printer": Printer,
  "credit-card": CreditCard,
  "gift": Gift,
  "flame": Flame,
  "zap": Zap,
  "cloud": Cloud,
  "database": Database,
  "server": Server,
  "terminal": Terminal,
  "git-branch": GitBranch,
  "git-commit": GitCommit,
  "github": Github,
  "linkedin": Linkedin,
  "youtube": Youtube,
  "slack": Slack,
  "figma": Figma,
  "chrome": Chrome,
  "apple": Apple,
  "plane": Plane,
  "map": Map,
  "calculator": Calculator,
  "chart-bar": BarChart3,
  "chart-pie": PieChartIcon,
  "activity": Activity,
  "shield": Shield,
  "key": Key,
  "log-in": LogIn,
  "log-out": LogOut,
  "refresh-cw": RefreshCw,
  "save": Save,
  "copy": Copy,
} satisfies IconMap;

export type IconName = keyof typeof iconMap;

export function getIcon(name: IconName): LucideIcon | null {
  return iconMap[name] || null;
}

export function Icon({
  name,
  size,
  className,
  ...props
}: React.SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  const IconComponent = getIcon(name);
  if (!IconComponent) return null;
  const decorative = !props["aria-label"] && !props["aria-labelledby"];
  return (
    <IconComponent
      size={size}
      className={className}
      aria-hidden={decorative ? true : undefined}
      {...props}
    />
  );
}

export const iconSizes = {
  button: 16,
  buttonSm: 14,
  buttonLg: 18,
  chip: 14,
  tag: 12,
  bubble: 20,
  nav: 14,
} as const;

export type IconSizeKey = keyof typeof iconSizes;

export function getIconSize(key: IconSizeKey): number {
  return iconSizes[key];
}