export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <span className="app-footer-brand">
          
          AI Health Assistant
        </span>
        <span className="app-footer-meta small muted">
          © {year} 
          
          
          · Not a substitute for professional medical advice.
        </span>
      </div>
    </footer>
  );
}
