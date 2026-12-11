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
import { Check, Copy, Sparkles } from "lucide-react";

const PromptCard = ({
  open,
  setIsOpen,
  prompt,
  isCopied,
  onCopy,
}) => {
  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="isolate max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto rounded-2xl border border-[#DCE6DE] bg-[#FDFEFC] p-4 shadow-xl shadow-[#193D32]/10 sm:gap-5 sm:p-6 sm:max-w-2xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-14 size-44 rounded-full border border-[#193D32]/10 bg-[#193D32]/[0.03]"
        />

        <DialogHeader className="relative z-10 gap-2 text-left">
          <div className="flex items-center gap-3 pr-8">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E6EDE7] text-[#477A62]">
              <Sparkles aria-hidden="true" className="size-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <DialogTitle className="text-lg font-semibold tracking-tight text-[#193D32]">
                  AI Improvement Prompt
                </DialogTitle>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EDE7] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#477A62]">
                  <span className="size-1.5 rounded-full bg-[#477A62]" />
                  READY TO USE
                </span>
              </div>
              <DialogDescription className="text-sm leading-relaxed text-[#64716A]">
                Copy this personalized prompt and paste it into your preferred AI
                tool to refine your document.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="relative z-10 overflow-hidden rounded-xl border border-[#DCE6DE] bg-[#F7F8F5] shadow-inner">
          <div className="flex items-center justify-between border-b border-[#DCE6DE]/80 bg-[#EFF4F0]/70 px-3.5 py-2 text-xs text-[#64716A]">
            <span className="font-medium text-[#193D32]">Generated Prompt</span>
            <span>
              {prompt ? `${prompt.length.toLocaleString()} chars` : "0 chars"}
            </span>
          </div>

          <Textarea
            value={prompt}
            readOnly
            className="min-h-[220px] max-h-[55vh] resize-y overflow-y-auto rounded-none border-0 bg-transparent px-4 py-3.5 text-sm leading-relaxed text-[#193D32] shadow-none focus-visible:ring-0 modern-scrollbar sm:min-h-[300px]"
          />
        </div>

        <DialogFooter className="relative z-10 -mx-4 -mb-4 rounded-b-2xl border-t border-[#DCE6DE] bg-[#F7F8F5] px-4 py-4 sm:-mx-6 sm:-mb-6 sm:px-6">
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
            className="h-10 rounded-xl border-[#DCE6DE] bg-white px-4 text-sm font-medium text-[#193D32] shadow-xs transition-colors hover:border-[#A9C5B2] hover:bg-[#E6EDE7]/40 hover:text-[#193D32]"
          >
            Close
          </Button>

          <Button
            onClick={onCopy}
            className="h-10 rounded-xl bg-[#193D32] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#285344]"
          >
            {isCopied ? (
              <Check className="mr-2 size-4" />
            ) : (
              <Copy className="mr-2 size-4" />
            )}
            {isCopied ? "Copied!" : "Copy Prompt"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PromptCard;
