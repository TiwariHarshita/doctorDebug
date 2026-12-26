// pages/DocsPage.tsx

// The SDK adds /api/v1/events itself, so show only the backend address.
const backendUrl = (
  import.meta.env.VITE_API_BASE_URL || "YOUR_BACKEND_URL"
).replace(/\/$/, "");

export default function DocsPage() {
  return (
    <div>
      <h1>DoctorDebug Docs</h1>

      <h2>1. Install SDK</h2>
      <pre>npm install @nofacecodexd/crackdock</pre>

      <h2>2. Initialize DoctorDebug</h2>
      <pre>{`import { DebugPilot } from "@nofacecodexd/crackdock";

const debugPilot = new DebugPilot({
  apiKey: process.env.DEBUGPILOT_API_KEY,
  endpoint: "${backendUrl}",
  service: "my-backend",
  environment: "production",
});`}</pre>

      <h2>3. Capture Express errors (add after your routes)</h2>
      <pre>{`app.use(debugPilot.expressErrorHandler());`}</pre>

      <h2>4. Capture errors yourself</h2>
      <pre>{`try {
  // your code
} catch (error) {
  await debugPilot.captureError(error);
}`}</pre>
    </div>
  );
}
