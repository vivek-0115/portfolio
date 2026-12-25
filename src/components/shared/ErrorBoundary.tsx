import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="p-container py-20 text-center text-sm opacity-85">
          <p className="font-semibold">Unable to render this section right now.</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 rounded-full border border-current/30 px-4 py-1.5 text-xs hover:bg-white/10"
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
