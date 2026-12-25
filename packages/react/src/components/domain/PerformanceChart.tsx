import React from "react";

export interface PerformanceChartProps { data: { label: string; value: number }[]; title?: string; className?: string; }
export function PerformanceChart({ data, title, className }: PerformanceChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className={`sys-perf-chart ${className ?? ""}`}>
      {title && <h4>{title}</h4>}
      <div className="sys-perf-bars">
        {data.map((d, i) => (
          <div key={i} className="sys-perf-row">
            <span className="sys-perf-label">{d.label}</span>
            <div className="sys-perf-bar-wrap"><div className="sys-perf-bar" style={{ width: `${(d.value / max) * 100}%` }} /></div>
            <span className="sys-perf-value">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}