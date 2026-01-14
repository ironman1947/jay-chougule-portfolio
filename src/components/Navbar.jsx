import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, setTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">Jay Chougule</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#internship">Internship</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* PASS PROPS HERE */}
      <ThemeToggle theme={theme} setTheme={setTheme} />
    </nav>
  );
}
