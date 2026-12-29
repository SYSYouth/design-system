import { translateDS } from "../../localization";
import React, { Component, ErrorInfo, ReactNode } from "react";

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  resetKeys?: any[];
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (prevProps.resetKeys !== this.props.resetKeys && this.state.hasError) {
      this.reset();
    }
  }

  reset = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div
          role="alert"
          style={{
            padding: "var(--space-4)",
            border: "1px solid var(--danger-border)",
            borderRadius: "var(--radius-md)",
            background: "var(--danger-bg)",
            color: "var(--danger-ink)",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-lg)", fontWeight: "var(--fw-bold)" }}>{translateDS("حدث خطأ")}</h3>
          <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-sm)" }}>
            {this.state.error?.message || translateDS("حدث خطأ غير متوقع")}
          </p>
          <button
            type="button"
            onClick={this.reset}
            style={{
              padding: "var(--space-1) var(--space-3)",
              border: "1px solid var(--site-card-border)",
              borderRadius: "var(--radius-md)",
              background: "var(--site-card)",
              color: "var(--site-fg)",
              cursor: "pointer",
              fontSize: "var(--text-sm)",
            }}
          >{translateDS("إعادة المحاولة")}</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
