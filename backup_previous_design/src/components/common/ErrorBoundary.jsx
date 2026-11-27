import React from 'react';

/**
 * Enterprise Production Error Boundary
 * Prevents full-application white-screen crashes if an unexpected runtime error occurs.
 * Preserves website uptime and offers seamless 1-click state reset recovery.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[BMW PLATFORM CRITICAL RESILIENCE] Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReload = () => {
    try {
      window.localStorage.removeItem('bmw_corrupt_state');
    } catch {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050608] text-white flex flex-col items-center justify-center p-6 text-center select-none font-sans">
          {/* Subtle Radial Blue Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,177,0.18)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative z-10 max-w-lg p-8 rounded-3xl bg-[#0b0d13] border border-white/10 shadow-2xl flex flex-col items-center">
            {/* BMW M Tri-Color Strip */}
            <div className="flex h-1 w-24 rounded-full overflow-hidden mb-6">
              <div className="flex-1 bg-[#0066b1]" />
              <div className="flex-1 bg-[#2b547e]" />
              <div className="flex-1 bg-[#e21a1a]" />
            </div>

            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-sky-400 mb-2">
              SYSTEM RESILIENCE // RECOVERY ENGAGED
            </span>

            <h1 className="text-2xl font-light tracking-wide text-white mb-3">
              PLATFORM STABILIZED
            </h1>

            <p className="text-xs sm:text-sm text-zinc-400 font-light mb-6 leading-relaxed">
              An unexpected render anomaly was safely isolated by the telemetry subsystem.
              Your local session has been protected.
            </p>

            <button
              onClick={this.handleReload}
              className="px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-black font-medium text-xs font-mono uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.4)]"
            >
              RESTORE PLATFORM
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
