import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface AIAssistantModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AIAssistantModal = ({ open, onOpenChange }: AIAssistantModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="bg-gradient-to-br from-blue-600 via-brand-secondary to-cyan-500 text-white rounded-xl p-4 mb-4 relative overflow-hidden">
            {/* Subtle AI pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1 left-2 w-1 h-1 bg-white rounded-full animate-pulse"></div>
              <div className="absolute top-3 right-4 w-0.5 h-0.5 bg-white rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-2 left-4 w-1 h-1 bg-white rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-1 right-2 w-0.5 h-0.5 bg-white rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
            </div>
            
            <DialogTitle className="flex items-center gap-2 text-white relative z-10 mb-0">
              <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400 animate-pulse" style={{animationDuration: '2s'}} />
              How can I help?
            </DialogTitle>
            <p className="text-sm opacity-90 mt-1 relative z-10">AI Assistant powered by Azure</p>
          </div>
        </DialogHeader>
        <div className="space-y-4">
          <Button
            variant="secondary"
            className="w-full justify-start text-left h-auto py-3 px-4 rounded-xl border border-brand-primary/20 hover:bg-brand-primary/5"
          >
            Surprise me with another recipe idea
          </Button>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">I want a recipe...</p>
            <Input
              placeholder="with pasta"
              className="rounded-xl border-brand-primary/20 focus:border-brand-primary"
            />
          </div>
          <div className="flex items-center gap-3 p-3 bg-brand-primary/5 rounded-xl border border-brand-primary/20">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 via-brand-secondary to-cyan-500 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
              {/* Mini AI pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1 left-1 w-0.5 h-0.5 bg-white rounded-full animate-pulse"></div>
                <div className="absolute bottom-1 right-1 w-0.5 h-0.5 bg-white rounded-full animate-pulse" style={{animationDelay: '0.7s'}}></div>
              </div>
              <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400 animate-pulse relative z-10" style={{animationDuration: '2s'}} />
            </div>
            <div className="text-sm">
              <p className="font-medium text-brand-primary">Pro Tip</p>
              <p className="text-muted-foreground">Long press recipe images for AI assistance</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
