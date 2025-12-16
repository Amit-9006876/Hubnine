import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface HighlightedTextProps {
  text: string;
  highlightTerms: string[];
  onTermClick: (term: string) => void;
}

const HighlightedText = ({ text, highlightTerms, onTermClick }: HighlightedTextProps) => {
  const segments = useMemo(() => {
    if (!highlightTerms.length) return [{ text, isHighlight: false }];

    // Sort terms by length (longest first) to match longer phrases first
    const sortedTerms = [...highlightTerms].sort((a, b) => b.length - a.length);
    
    // Create a regex pattern that matches any of the terms (case insensitive)
    const pattern = sortedTerms
      .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|');
    const regex = new RegExp(`(${pattern})`, 'gi');

    const parts: { text: string; isHighlight: boolean; matchedTerm?: string }[] = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      // Add non-matching text before this match
      if (match.index > lastIndex) {
        parts.push({
          text: text.slice(lastIndex, match.index),
          isHighlight: false
        });
      }

      // Add the matching term
      parts.push({
        text: match[0],
        isHighlight: true,
        matchedTerm: match[0]
      });

      lastIndex = regex.lastIndex;
    }

    // Add remaining text after last match
    if (lastIndex < text.length) {
      parts.push({
        text: text.slice(lastIndex),
        isHighlight: false
      });
    }

    return parts;
  }, [text, highlightTerms]);

  return (
    <div className="text-foreground leading-relaxed whitespace-pre-wrap font-serif">
      {segments.map((segment, index) => {
        if (segment.isHighlight) {
          return (
            <button
              key={index}
              onClick={() => onTermClick(segment.matchedTerm || segment.text)}
              className={cn(
                "bg-highlight/60 hover:bg-highlight-active px-0.5 rounded cursor-pointer",
                "transition-colors duration-200 font-medium text-foreground",
                "underline decoration-primary/40 decoration-2 underline-offset-2",
                "hover:decoration-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
              )}
            >
              {segment.text}
            </button>
          );
        }
        return <span key={index}>{segment.text}</span>;
      })}
    </div>
  );
};

export default HighlightedText;
