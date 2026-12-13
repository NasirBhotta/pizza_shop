'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  readonly sectionId: string;
  readonly children: ReactNode;
}

interface State {
  readonly hasError: boolean;
}

export class SectionErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      console.error(`[SectionErrorBoundary:${this.props.sectionId}]`, error, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          id={this.props.sectionId}
          className="px-4 py-12 text-center text-sm opacity-80"
          role="region"
          aria-label={`Fallback for ${this.props.sectionId}`}
        >
          Section temporarily unavailable. Menu and ordering controls remain accessible below.
        </section>
      );
    }
    return this.props.children;
  }
}

