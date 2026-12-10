import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Sohal Insurance page rendering failed.", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <h1>We could not load this page.</h1>
          <p>Please refresh the page or contact Sohal Insurance by phone or WhatsApp.</p>
          <button type="button" onClick={() => window.location.reload()}>Refresh page</button>
        </main>
      );
    }

    return this.props.children;
  }
}
