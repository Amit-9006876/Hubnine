import { forwardRef, useImperativeHandle, useRef, useCallback, useState, useMemo } from "react";
import { cn } from "@/lib/utils";

interface InputTextDisplayProps {
  text: string;
  highlightTerms: string[];
}

export interface InputTextDisplayRef {
  scrollToTerm: (term: string) => void;
}

const InputTextDisplay = forwardRef<InputTextDisplayRef, InputTextDisplayProps>(
  ({ text, highlightTerms }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeTermId, setActiveTermId] = useState<string | null>(null);

    const scrollToTerm = useCallback((term: string) => {
      if (!containerRef.current) return;

      // Find the first occurrence of the term
      const lowerText = text.toLowerCase();
      const lowerTerm = term.toLowerCase();
      const index = lowerText.indexOf(lowerTerm);
      
      if (index === -1) return;

      const targetId = `term-${index}-${term.length}`;
      const targetElement = containerRef.current.querySelector(`[data-term-id="${targetId}"]`);
      
      if (targetElement) {
        // Get the scrollable parent
        const scrollContainer = containerRef.current.closest('.overflow-y-auto');
        
        if (scrollContainer) {
          // Calculate scroll position to center the element
          const containerRect = scrollContainer.getBoundingClientRect();
          const elementRect = targetElement.getBoundingClientRect();
          const scrollTop = scrollContainer.scrollTop;
          
          const targetScrollTop = scrollTop + elementRect.top - containerRect.top - (containerRect.height / 2) + (elementRect.height / 2);
          
          // Smooth scroll to the element
          scrollContainer.scrollTo({
            top: Math.max(0, targetScrollTop),
            behavior: 'smooth'
          });
        }

        // Trigger highlight animation
        setActiveTermId(targetId);
        
        // Remove highlight after animation
        setTimeout(() => {
          setActiveTermId(null);
        }, 2000);
      }
    }, [text]);

    useImperativeHandle(ref, () => ({
      scrollToTerm
    }), [scrollToTerm]);

    // Parse text and create segments with term markers
    const segments = useMemo(() => {
      if (!highlightTerms.length) {
        return [{ text, isMatch: false, termId: null, index: 0 }];
      }

      // Sort terms by length (longest first) to match longer phrases first
      const sortedTerms = [...highlightTerms].sort((a, b) => b.length - a.length);
      
      // Create regex pattern for all terms
      const pattern = sortedTerms
        .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('|');
      const regex = new RegExp(`(${pattern})`, 'gi');

      const result: { text: string; isMatch: boolean; termId: string | null; index: number }[] = [];
      let lastIndex = 0;
      let match;

      while ((match = regex.exec(text)) !== null) {
        // Add non-matching text before this match
        if (match.index > lastIndex) {
          result.push({
            text: text.slice(lastIndex, match.index),
            isMatch: false,
            termId: null,
            index: lastIndex
          });
        }

        // Add the matching term with a unique ID based on position
        result.push({
          text: match[0],
          isMatch: true,
          termId: `term-${match.index}-${match[0].length}`,
          index: match.index
        });

        lastIndex = regex.lastIndex;
      }

      // Add remaining text after last match
      if (lastIndex < text.length) {
        result.push({
          text: text.slice(lastIndex),
          isMatch: false,
          termId: null,
          index: lastIndex
        });
      }

      return result;
    }, [text, highlightTerms]);

    return (
      <div 
        ref={containerRef} 
        className="text-foreground leading-relaxed font-serif whitespace-pre-wrap"
      >
        {segments.map((segment, idx) => {
          if (segment.isMatch && segment.termId) {
            const isActive = activeTermId === segment.termId;
            return (
              <span
                key={idx}
                data-term-id={segment.termId}
                className={cn(
                  "transition-all duration-300 rounded px-0.5",
                  isActive && "bg-highlight-active ring-2 ring-primary ring-offset-1"
                )}
              >
                {segment.text}
              </span>
            );
          }
          return <span key={idx}>{segment.text}</span>;
        })}
      </div>
    );
  }
);

InputTextDisplay.displayName = "InputTextDisplay";

export default InputTextDisplay;
