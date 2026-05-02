export default function Footer() {
  const year = new Date().getFullYear();
  const token = localStorage.getItem("token");

  // Don't render footer at all if not logged in
  if (!token) return null;

  return (
    <footer className="bg-white border-t border-gray-100 py-5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <div className="w-5 h-5 bg-[#1565c0] rounded flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          AI Health Assistant
        </span>
        <span className="text-xs text-gray-400">
          © {year} · Not a substitute for professional medical advice.
        </span>
      </div>
    </footer>
  );
}