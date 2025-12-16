import { useRef, useCallback } from "react";
import { FileText, ClipboardList } from "lucide-react";
import TextPanel from "./TextPanel";
import HighlightedText from "./HighlightedText";
import InputTextDisplay, { InputTextDisplayRef } from "./InputTextDisplay";
import { inputText, summaryText, highlightedTerms } from "@/data/sampleMedicalData";
import { toast } from "sonner";

const DocumentViewer = () => {
  const inputPanelRef = useRef<HTMLDivElement>(null);
  const inputDisplayRef = useRef<InputTextDisplayRef>(null);

  const handleTermClick = useCallback((term: string) => {
    // Check if term exists in input text
    const termLower = term.toLowerCase();
    const inputLower = inputText.toLowerCase();
    
    if (!inputLower.includes(termLower)) {
      toast.error(`Term "${term}" not found in the document`);
      return;
    }

    // Scroll to term in input panel
    if (inputDisplayRef.current) {
      inputDisplayRef.current.scrollToTerm(term);
      toast.success(`Scrolled to "${term}"`, {
        duration: 2000,
      });
    }
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-[calc(100vh-12rem)] min-h-[500px]">
      {/* Input Panel - Full Medical Notes */}
      <TextPanel
        ref={inputPanelRef}
        title="Medical Document"
        icon={<FileText className="w-5 h-5" />}
        className="flex-1 lg:w-1/2"
      >
        <InputTextDisplay 
          ref={inputDisplayRef}
          text={inputText}
          highlightTerms={highlightedTerms}
        />
      </TextPanel>

      {/* Output Panel - Summary with Highlights */}
      <TextPanel
        title="Summary"
        icon={<ClipboardList className="w-5 h-5" />}
        className="flex-1 lg:w-1/2"
      >
        <div className="mb-4 p-3 bg-secondary/50 rounded-md border border-border">
          <p className="text-sm text-muted-foreground">
            Click on any <span className="bg-highlight/60 px-1 rounded font-medium text-foreground">highlighted term</span> to scroll to its location in the medical document.
          </p>
        </div>
        <HighlightedText 
          text={summaryText}
          highlightTerms={highlightedTerms}
          onTermClick={handleTermClick}
        />
      </TextPanel>
    </div>
  );
};

export default DocumentViewer;
