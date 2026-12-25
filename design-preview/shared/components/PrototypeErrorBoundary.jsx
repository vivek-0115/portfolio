import { Component } from 'react'

export class PrototypeErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="dp-container py-20 text-center text-sm opacity-85"
        >
          <p className="font-semibold">This preview element failed to render.</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 rounded-full border border-current/30 px-4 py-1.5 text-xs hover:bg-white/10"
          >
            Retry preview
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
