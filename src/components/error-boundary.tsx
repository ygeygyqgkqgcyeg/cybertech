import { Component, ReactNode } from 'react';

import { ErrorScreen } from '@/components/error-screen';

type Props = { children: ReactNode };
type State = { failed: boolean };

// Catches errors thrown while rendering, so the app shows a message instead of closing.
// Error boundaries have to be class components.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <ErrorScreen
        title="Something went wrong"
        message="Sorry about that. Please try again."
        onRetry={() => this.setState({ failed: false })}
      />
    );
  }
}
