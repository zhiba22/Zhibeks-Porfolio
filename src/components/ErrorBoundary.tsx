import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  renderFallback: () => ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Report to a monitoring service if one is ever added; kept silent in production.
    void error;
    void errorInfo;
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.renderFallback();
    }
    return this.props.children;
  }
}
