import type { ReactNode } from 'react';

export interface Program {
  category: string;
  details: string;
}

export interface Zone {
  name: string;
  // Fix: Replaced JSX.Element with ReactNode to resolve "Cannot find namespace 'JSX'" error.
  icon: ReactNode;
  description: string;
  color: string;
}

export interface NavLink {
    href: string;
    label: string;
}