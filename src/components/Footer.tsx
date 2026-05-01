export default function Footer() {
  return (
    <footer className="py-8 px-12 border-t border-medium/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-light/40 uppercase tracking-[0.2em]">
      <div>&copy; 2026 Designed by Vincent Lee Duriga</div>
      <div className="flex gap-8 mt-4 md:mt-0">
        <a href="https://www.linkedin.com/in/vincent-lee-duriga-19b1b4385/?skipRedirect=true" className="hover:text-light transition-colors">LinkedIn</a>
        <a href="https://www.facebook.com/duriga.vince123" className="hover:text-light transition-colors">Facebook</a>
        <a href="https://github.com/vinceaintreadin-21" className="hover:text-light transition-colors">GitHub</a>
      </div>
    </footer>
  );
}
