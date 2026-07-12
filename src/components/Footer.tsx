export default function Footer() {
  return (
    <footer className="bg-[#0c0f0f] border-t border-[#5a4136]/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-5 md:px-16 py-12 max-w-[1280px] mx-auto">
        <div className="space-y-6">
          <a
            className="font-headline-md text-headline-md text-on-surface focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] inline-block"
            href="#"
          >
            MARK3D
          </a>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
            Precision engineered additive manufacturing solutions for high-performance industrial
            applications.
          </p>
          <p className="font-label-mono text-xs text-on-surface-variant opacity-70">
            © 2024 MARK3D INDUSTRIAL. PRECISION ENGINEERED.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:justify-items-end">
          <div className="space-y-4">
            <p className="font-label-mono text-label-mono text-on-surface font-semibold tracking-wider">
              NAVIGATE
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#capabilities"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#printers"
                >
                  Printers
                </a>
              </li>
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#registry"
                >
                  Case Studies
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="font-label-mono text-label-mono text-on-surface font-semibold tracking-wider">
              CONNECT
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  className="font-label-mono text-xs text-on-surface-variant hover:text-[#ffb693] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693]"
                  href="#"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
