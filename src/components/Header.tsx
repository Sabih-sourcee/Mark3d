import { RefObject } from "react";
import { useScrollPosition } from "../hooks/useScrollPosition";

interface HeaderProps {
  onOpenDrawer: () => void;
  hamburgerRef: RefObject<HTMLButtonElement | null>;
}

export default function Header({ onOpenDrawer, hamburgerRef }: HeaderProps) {
  const isScrolled = useScrollPosition(50);

  return (
    <header
      id="nav"
      className={`fixed top-0 left-0 w-full z-50 bg-[#121414]/80 backdrop-blur-md border-b border-[#5a4136]/30 transition-all duration-300 ${
        isScrolled ? "py-2 shadow-2xl" : "py-4"
      }`}
    >
      <nav className="flex justify-between items-center w-full px-5 md:px-16 py-2 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-8">
          <a
            className="font-headline-lg text-headline-lg tracking-tighter text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#"
          >
            MARK3D
          </a>
          <div className="hidden md:flex gap-6 items-center">
            <a
              className="font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
              href="#capabilities"
            >
              Capabilities
            </a>
            <a
              className="font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
              href="#printers"
            >
              Printers
            </a>
            <a
              className="font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
              href="#industries"
            >
              Industries
            </a>
            <a
              className="font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
              href="#registry"
            >
              Registry
            </a>
            <a
              className="font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
              href="#contact"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden md:block bg-[#ff6b00] text-[#351000] font-label-mono text-label-mono px-6 py-2 transition-all duration-200 hover:brightness-110 active:scale-95 focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
          >
            GET QUOTE
          </a>
          <button
            ref={hamburgerRef}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer"
            onClick={onOpenDrawer}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
