import React from "react";
import { Box, Container as MContainer, Title, Text, Group, Stack, Badge } from "@mantine/core";
import { Button } from "../ui/Button";

/** يعدّ الأرقام البسيطة (27 / 150+) بحركة قصيرة؛ أي نص تاني يظهر كما هو. */
const CountUp = ({ value }: { value: string }) => {
  const match = /^([+-]?)(\d+)([+%]?)$/.exec(value);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = React.useState(() => {
    if (!match) return 0;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return target;
    return 0;
  });

  React.useEffect(() => {
    if (!match) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!match) return <>{value}</>;
  return <>{match[1]}{n}{match[3]}</>;
};

export interface HeroProps {
  title: string;
  subtitle?: React.ReactNode;
  accentText?: string;
  badge?: string;
  primaryCta?: { label: string; onClick: () => void; icon?: React.ReactNode };
  secondaryCta?: { label: string; onClick: () => void; icon?: React.ReactNode };
  stats?: Array<{ value: string; label: string }>;
  image?: string;
  imageAlt?: string;
  className?: string;
}

export const Hero = ({
  title,
  subtitle,
  accentText,
  badge,
  primaryCta,
  secondaryCta,
  stats = [],
  image,
  imageAlt,
  className = "",
}: HeroProps) => (
  <Box component="section" className={`sys-hero ${className}`}>
    <MContainer className={`sys-wrap ${image ? "sys-hero-grid" : ""}`}>
      <div>
        {badge && (
          /* Mantine's light primary badge sits on the dark hero with a
             translucent blue fill → unreadable. Use the hero badge contract. */
          <span className="sys-badge-open">
            <span className="dot" aria-hidden="true" /> {badge}
          </span>
        )}
        <Title order={1} className="sys-h1">
          {title.split("{accent}").map((part, i) =>
            i % 2 === 1 ? <span key={i} style={{ color: "var(--site-hero-accent)" }}>{part}</span> : part
          )}
          {accentText && <span style={{ color: "var(--site-hero-accent)" }}>{accentText}</span>}
        </Title>
        {subtitle && (
          <Text className="sys-lead" mt="sm">
            {subtitle}
          </Text>
        )}
        {(primaryCta || secondaryCta) && (
          <Group className="sys-hero-cta" mt="lg">
            {primaryCta && (
              <Button variant="primary" size="lg" rightIcon={primaryCta.icon} onClick={primaryCta.onClick}>
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button variant="outline-light" size="lg" leftIcon={secondaryCta.icon} onClick={secondaryCta.onClick}>
                {secondaryCta.label}
              </Button>
            )}
          </Group>
        )}
        {stats.length > 0 && (
          /* div مش Group: Group بيحط display:flex inline فيلغي شبكة .sys-stat-grid */
          <div className="sys-stat-grid" style={{ marginTop: "var(--space-8)" }}>
            {stats.map((stat, i) => (
              <Stack key={stat.label} className="sys-stat" gap={2} style={{ "--stat-i": i } as React.CSSProperties}>
                <Text fw={900} fz="1.4rem">
                  <bdi><CountUp value={stat.value} /></bdi>
                </Text>
                <Text fz="sm">{stat.label}</Text>
              </Stack>
            ))}
          </div>
        )}
      </div>
      {image && (
        <Box className="sys-hero-media sys-hide-mobile">
          <img
            src={image}
            alt={imageAlt || ""}
            width={1200}
            height={800}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </Box>
      )}
    </MContainer>
  </Box>
);

export interface StatGridProps {
  stats: Array<{ value: string; label: string }>;
  className?: string;
}

export const StatGrid = ({ stats, className = "" }: StatGridProps) => (
  <div className={`sys-stat-grid ${className}`}>
    {stats.map((stat, i) => (
      <Stack key={stat.label} className="sys-stat" gap={2} style={{ "--stat-i": i } as React.CSSProperties}>
        <Text fw={900} fz="1.4rem">
          <bdi><CountUp value={stat.value} /></bdi>
        </Text>
        <Text fz="sm">{stat.label}</Text>
      </Stack>
    ))}
  </div>
);

export interface BadgeOpenProps {
  children: React.ReactNode;
  className?: string;
}

export const BadgeOpen = ({ children, className = "" }: BadgeOpenProps) => (
  <Badge variant="light" color="primary" radius="xl" className={`sys-badge-open ${className}`}>
    <span className="dot" aria-hidden="true" /> {children}
  </Badge>
);