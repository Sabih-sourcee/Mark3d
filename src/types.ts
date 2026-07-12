export interface Capability {
  number: string;
  title: string;
  description: string;
}

export interface Industry {
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface PrinterSpec {
  label: string;
  value: string;
}

export interface Printer {
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  specs: PrinterSpec[];
}

export interface CaseStudy {
  episode: string;
  date: string;
  title: string;
  description: string;
}

export interface ProofStat {
  target: number;
  suffix: string;
  label: string;
}
