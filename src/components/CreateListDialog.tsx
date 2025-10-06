import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListChecks, ChevronRight } from "lucide-react";
import { cartStore } from "@/lib/cartStore";

interface CreateListDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onListCreated?: (listId: string) => void;
}

export const CreateListDialog = ({ open, onOpenChange, onListCreated }: CreateListDialogProps) => {
  const [listName, setListName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (listName.trim()) {
      const newList = cartStore.createList(listName.trim());
      setListName("");
      onOpenChange(false);
      onListCreated?.(newList.id);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <ListChecks className="w-6 h-6" />
            Create new List
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              What are you going to name this list?
            </label>
            <Input
              placeholder="List Name"
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              className="rounded-lg"
              autoFocus
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              className="rounded-full bg-[hsl(142,71%,45%)] hover:bg-[hsl(142,71%,40%)] text-white px-6"
              disabled={!listName.trim()}
            >
              Continue
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
