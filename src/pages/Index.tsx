import { FileSearch } from "lucide-react";
import DocumentViewer from "@/components/DocumentViewer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto px-4 py-6 lg:py-8">
        {/* Header */}
        <header className="mb-6 lg:mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileSearch className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              Medical Document Viewer
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            View medical notes alongside a summary. Click highlighted terms in the summary to jump to their location in the full document.
          </p>
        </header>

        {/* Document Viewer */}
        <DocumentViewer />

        {/* Footer */}
        <footer className="mt-6 pt-4 border-t text-center text-sm text-muted-foreground">
          <p>Medical Document Cross-Reference Tool</p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
