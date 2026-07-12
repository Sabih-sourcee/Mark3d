import { useRef, useEffect, RefObject } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  hamburgerRef: RefObject<HTMLButtonElement | null>;
}

export default function MobileDrawer({ isOpen, onClose, hamburgerRef }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Focus trap inside the drawer
  useFocusTrap(isOpen, drawerRef);

  // Restore focus to hamburger button on close
  useEffect(() => {
    if (!isOpen) {
      hamburgerRef.current?.focus();
    }
  }, [isOpen, hamburgerRef]);

  // Handle escape key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={drawerRef}
      className={`fixed inset-0 z-[60] bg-[#0a0a0a] transform transition-transform duration-300 ease-in-out md:hidden ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      id="mobile-menu-drawer"
    >
      <div className="flex flex-col h-full p-5">
        <div className="flex justify-between items-center mb-12">
          <span className="font-headline-lg text-headline-lg tracking-tighter text-on-surface">
            MARK3D
          </span>
          <button
            aria-label="Close menu"
            className="p-2 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            onClick={onClose}
          >
            <span className="material-symbols-outlined text-on-surface">close</span>
          </button>
        </div>
        <nav className="flex flex-col gap-8">
          <a
            className="text-2xl font-label-mono text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#capabilities"
            onClick={onClose}
          >
            Capabilities
          </a>
          <a
            className="text-2xl font-label-mono text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#printers"
            onClick={onClose}
          >
            Printers
          </a>
          <a
            className="text-2xl font-label-mono text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#industries"
            onClick={onClose}
          >
            Industries
          </a>
          <a
            className="text-2xl font-label-mono text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#registry"
            onClick={onClose}
          >
            Registry
          </a>
          <a
            className="text-2xl font-label-mono text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
            href="#contact"
            onClick={onClose}
          >
            Contact
          </a>
        </nav>
        <div className="mt-auto">
          <a
            href="#contact"
            onClick={onClose}
            className="block text-center w-full bg-[#ff6b00] text-[#351000] font-label-mono text-label-mono py-4 focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] hover:brightness-110 active:scale-[0.98] transition-all"
          >
            GET QUOTE
          </a>
        </div>
      </div>
    </div>
  );
}
