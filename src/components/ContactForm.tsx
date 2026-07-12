import React, { useState, FormEvent } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !company.trim()) {
      setStatus("error");
      setStatusMessage("Required fields missing. Please complete the form.");
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    // Simulated network submit (1.5s delay)
    setTimeout(() => {
      setStatus("success");
      setStatusMessage("Thank you. Our engineering team will contact you shortly.");
      
      // Clear form inputs
      setName("");
      setCompany("");
      setEmail("");
      setProjectType("");

      // Success auto-reset after 5s
      setTimeout(() => {
        setStatus("idle");
        setStatusMessage("");
      }, 5000);
    }, 1500);
  };

  return (
    <section className="py-24 bg-[#0a0a0a]" id="contact">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-6 font-bold leading-tight uppercase">
            READY TO
            <br />
            ENGINEER?
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-12 max-w-md">
            Contact our technical team for a part assessment or a live demonstration of our 3D
            printing ecosystem.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-[#5a4136]/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffb693]">mail</span>
              </div>
              <span className="font-label-mono text-label-mono text-[#e2e2e2]">
                ENGINEERING@MARK3D.INDUSTRIAL
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-[#5a4136]/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffb693]">location_on</span>
              </div>
              <span className="font-label-mono text-label-mono uppercase text-[#e2e2e2]">
                Stuttgart // Detroit // Sheffield
              </span>
            </div>
          </div>
        </div>

        <div>
          <form
            onSubmit={handleSubmit}
            className="bg-[#121414] p-10 border border-[#5a4136]/30 space-y-8"
            id="contact-form"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase font-semibold" htmlFor="name">
                  Name *
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#0a0a0a] border border-[#5a4136]/30 focus:border-[#ff6b00] focus:ring-0 text-on-surface p-4 transition-all focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-mono text-xs text-on-surface-variant uppercase font-semibold" htmlFor="company">
                  Company *
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Org / Facility"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="bg-[#0a0a0a] border border-[#5a4136]/30 focus:border-[#ff6b00] focus:ring-0 text-on-surface p-4 transition-all focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-label-mono text-xs text-on-surface-variant uppercase font-semibold" htmlFor="email">
                Work Email *
              </label>
              <input
                id="email"
                type="email"
                placeholder="email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#0a0a0a] border border-[#5a4136]/30 focus:border-[#ff6b00] focus:ring-0 text-on-surface p-4 transition-all focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-label-mono text-xs text-on-surface-variant uppercase font-semibold" htmlFor="project-type">
                Project Type
              </label>
              <select
                id="project-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="bg-[#0a0a0a] border border-[#5a4136]/30 focus:border-[#ff6b00] focus:ring-0 text-on-surface p-4 transition-all focus:outline-none appearance-none"
              >
                <option value="" disabled>
                  Select project type
                </option>
                <option value="part-replacement">Part Replacement</option>
                <option value="validation">New Design Validation</option>
                <option value="tooling">Production Tooling</option>
                <option value="purchase">System Purchase</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-[#ff6b00] text-[#351000] font-label-mono text-label-mono py-4 hover:brightness-110 active:scale-[0.99] transition-all uppercase tracking-widest focus:outline-2 focus:outline-offset-2 focus:outline-[#ffb693] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed font-bold"
            >
              {status === "sending" ? "SENDING..." : status === "success" ? "SUBMITTED" : "Submit Inquiry"}
            </button>

            {statusMessage && (
              <div
                className={`font-label-mono text-xs text-center p-2 rounded ${
                  status === "success" ? "text-[#ffb693] bg-[#ff6b00]/10" : "text-red-400 bg-red-950/20"
                }`}
              >
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
