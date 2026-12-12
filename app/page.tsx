// Rendered on the server for every request: the time below is the server's.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <span className="mark">Next.js</span>
      <h1>It works.</h1>
      <p>
        A Next.js app rendered on its own server in the EU. This page was made at{" "}
        <code>{new Date().toISOString()}</code>.
      </p>
      <ul>
        <li>Edit <code>app/page.tsx</code> and push: the new version goes live without downtime.</li>
        <li>Every pull request gets its own preview address.</li>
        <li>
          Database: {process.env.DATABASE_URL ? "connected (DATABASE_URL is set)" : "turn it on in the project's Database tab"}.
        </li>
        <li>Health check: <a href="/api/health"><code>/api/health</code></a></li>
      </ul>
    </main>
  );
}
