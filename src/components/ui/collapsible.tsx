"use client";

import { ChevronDown } from "lucide-react";
import { useState, createContext, useContext, ReactNode } from "react";

// Context for sharing state between Collapsible components
interface CollapsibleContextType {
  isOpen: boolean;
  toggle: () => void;
}

const CollapsibleContext = createContext<CollapsibleContextType | undefined>(undefined);

function useCollapsible() {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("Collapsible components must be used within a Collapsible");
  }
  return context;
}

// Main Collapsible container
interface CollapsibleProps {
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function Collapsible({ children, defaultOpen = false, className = "" }: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <CollapsibleContext.Provider value={{ isOpen, toggle }}>
      <div className={className}>{children}</div>
    </CollapsibleContext.Provider>
  );
}

// Trigger button that toggles the collapsible
interface CollapsibleTriggerProps {
  children: ReactNode;
  className?: string;
  showChevron?: boolean;
}

export function CollapsibleTrigger({ 
  children, 
  className = "",
  showChevron = true 
}: CollapsibleTriggerProps) {
  const { isOpen, toggle } = useCollapsible();

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex items-center justify-between w-full text-left ${className}`}
      aria-expanded={isOpen}
    >
      <div className="flex items-center gap-2">{children}</div>
      {showChevron && (
        <ChevronDown
          className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      )}
    </button>
  );
}

// Content that shows/hides
interface CollapsibleContentProps {
  children: ReactNode;
  className?: string;
}

export function CollapsibleContent({ children, className = "" }: CollapsibleContentProps) {
  const { isOpen } = useCollapsible();

  if (!isOpen) return null;

  return (
    <div 
      className={`overflow-hidden transition-all duration-200 ${className}`}
      role="region"
    >
      {children}
    </div>
  );
}
