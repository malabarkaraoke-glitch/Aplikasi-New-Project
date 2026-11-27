export default function App() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
        <img
          src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6"
          alt="GHBanner"
          className="w-full h-auto object-cover"
        />
        <div className="p-8 text-center space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">
            Built with AI Studio
          </h1>
          <p className="text-neutral-600">
            The fastest path from prompt to production with Gemini.
          </p>
          <div className="pt-2">
            <a
              href="https://aistudio.google.com/apps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 text-sm font-medium text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Start building
            </a>
          </div>
          <p className="pt-4 border-t border-neutral-100 text-xs text-neutral-500">
            Imported from <code>malabarkaraoke-glitch/Aplikasi-New-Project</code>. The repository contained only <code>README.md</code>, so a minimal Vite + React shell was created to boot on port 3000.
          </p>
        </div>
      </div>
    </main>
  );
}
