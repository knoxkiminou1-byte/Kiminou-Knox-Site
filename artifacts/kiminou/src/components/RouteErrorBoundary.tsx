import { Component, type ErrorInfo, type ReactNode } from "react";

/** Keeps a fault on one page from blanking the whole site. */
export default class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[RouteErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main id="main-content" className="wrap section">
        <h1>This page didn't load.</h1>
        <p className="lede mt-5">Reload to try again, or go to one of these.</p>
        <nav aria-label="Other pages" className="mt-6 flex flex-wrap gap-x-6">
          {[["/", "Home"], ["/books", "Books"], ["/author", "Bio"], ["/blog", "Essays"], ["/contact", "Contact"]].map(([href, label]) => (
            <a key={href} href={href} className="link py-2">{label}</a>
          ))}
        </nav>
      </main>
    );
  }
}
