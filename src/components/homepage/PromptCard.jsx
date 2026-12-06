import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

const PromptCard = ({
  open,
  setIsOpen,
  prompt,
  isCopied,
  onCopy,
}) => {
  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI Improvement Prompt</DialogTitle>
          <DialogDescription>
            Your personalized prompt is ready. Copy it and use it
            with your preferred AI tool to improve your document.
          </DialogDescription>
        </DialogHeader>

        <Textarea
          value={prompt}
          readOnly
          className="min-h-[320px] resize-y text-sm leading-relaxed"
        />

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
          >
            Close
          </Button>

          <Button onClick={onCopy}>
            <Copy className="mr-2 size-4" />
            {isCopied ? "Copied!" : "Copy Prompt"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PromptCard;
