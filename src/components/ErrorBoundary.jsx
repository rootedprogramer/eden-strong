import { Component } from 'react';

// If a screen crashes, show a way back instead of a blank page.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('Screen crashed', error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const button = { display: 'block', width: '100%', marginTop: 12, padding: 15, borderRadius: 999, border: 'none', fontFamily: "'Montserrat', sans-serif", fontSize: 15, fontWeight: 600, cursor: 'pointer' };
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 28, background: 'var(--es-bg, #F5EFE5)' }}>
        <div style={{ maxWidth: 360, textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 500, color: 'var(--es-ink, #12301F)' }}>Something went wrong</h1>
          <p style={{ margin: '10px 0 8px', fontFamily: "'Montserrat', sans-serif", fontSize: 14, lineHeight: 1.6, color: 'var(--es-mute, #4C5D51)' }}>This page hit a snag. Your progress is saved.</p>
          <button onClick={() => window.location.assign('/dashboard')} style={{ ...button, background: 'var(--es-ink, #12301F)', color: 'var(--es-bg, #F5EFE5)' }}>Back to Today</button>
          <button onClick={() => window.location.reload()} style={{ ...button, background: 'transparent', color: 'var(--es-ink, #12301F)' }}>Try again</button>
        </div>
      </div>
    );
  }
}
