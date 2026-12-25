import React from "react";

export interface ChartLegendItem {
  label: string;
  color: string;
}

export interface ChartFrameProps {
  /** Accessible name of the chart (also rendered as the visible caption). */
  title: string;
  /** Longer description announced to screen readers. */
  description?: string;
  /** Optional legend; charts should not rely on colour alone. */
  legend?: ChartLegendItem[];
  /** Tabular equivalent of the plotted data, exposed to assistive tech only. */
  dataTable?: {
    caption?: string;
    columns: string[];
    rows: Array<Array<string | number>>;
  };
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps a Mantine/recharts chart with the accessibility contract the design
 * system documents: a name (`role="img"` + label), a legend, and a textual
 * data table for screen readers. Recharts SVG output has no accessible name of
 * its own, so the wrapper carries it.
 */
export const ChartFrame = ({
  title,
  description,
  legend,
  dataTable,
  children,
  className = "",
}: ChartFrameProps) => {
  const label = description ? `${title}. ${description}` : title;
  return (
    <figure className={`sys-chart ${className}`.trim()}>
      <figcaption className="sys-chart-title">{title}</figcaption>
      <div className="sys-chart-canvas" role="img" aria-label={label}>
        {children}
      </div>
      {legend && legend.length > 0 && (
        <ul className="sys-chart-legend" aria-hidden="true">
          {legend.map((item) => (
            <li key={item.label}>
              <span className="sys-chart-legend-dot" style={{ background: item.color }} />
              {item.label}
            </li>
          ))}
        </ul>
      )}
      {dataTable && (
        <table className="sys-sr-only">
          <caption>{dataTable.caption ?? title}</caption>
          <thead>
            <tr>
              {dataTable.columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataTable.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
};

ChartFrame.displayName = "ChartFrame";
