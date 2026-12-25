export type SiteId = "medical" | "youth" | "competition";
export type TabId = SiteId | "system";
export type Mode = "light" | "dark";

export interface SiteConfig {
  id: SiteId;
  label: string;
  heading: string;
  tagline: string;
}

export interface ToastMsg {
  msg: string;
  kind: "ok" | "err";
}

export interface StatItem {
  label: string;
  value: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface PartnerItem {
  name: string;
  logo?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  status: "Published" | "Draft";
}

export interface LeaderboardItem {
  rank: number;
  name: string;
  points: number;
  badge: string;
}

export interface ValueItem {
  icon: React.ReactNode;
  title: string;
  body: string;
}

export interface CompetitionTrack {
  id: "tech" | "arts";
  tag: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  chips: string[];
  criteria: string[];
}

export interface CompetitionStat {
  label: string;
  value: string;
}

export interface CompetitionRule {
  num: number;
  title: string;
  body: string;
}

export interface ProofItem {
  icon: React.ReactNode;
  title: string;
  body: string;
}

export interface JudgingItem {
  icon: React.ReactNode;
  title: string;
}

export interface QAItem {
  icon: React.ReactNode;
  label: string;
}

export interface CompetitionFAQ {
  q: string;
  a: string;
}

export interface ArchitectureLayer {
  icon: React.ReactNode;
  file: string;
  title: string;
  body: string;
}

export interface Identity {
  name: string;
  persona: string;
  changes: string;
  fixed: string;
}

export interface ComponentAPI {
  name: string;
  base: string;
  variants: string;
  states: string;
}

export interface IconSize {
  context: string;
  size: string;
}

export interface RuleItem {
  rule: string;
}

export interface BrandSwatch {
  name: string;
  sw: string[];
}

export interface TypeScaleItem {
  token: string;
  sample: string;
  note: string;
}

export interface SpacingStep {
  token: string;
  value: string;
}

export interface RadiusItem {
  token: string;
  value: string;
  usage: string;
}

export interface ElevationItem {
  token: string;
  value: string;
}

export interface DurationItem {
  token: string;
  value: string;
  usage: string;
}

export interface ZIndexItem {
  token: string;
  value: string;
}

export interface NavTab {
  id: TabId;
  label: string;
  icon?: React.ReactNode;
}