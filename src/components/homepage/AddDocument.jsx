
"use client";

import { useState } from "react";
import { FileText, Upload, ClipboardPaste, FileUp } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const AddDocument = () => {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <section className="space-y-5 rounded-2xl border border-[#DCE6DE] bg-white p-5 shadow-sm">
      {/* Section heading */}
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6EDE7] text-sm font-bold text-[#193D32]">
          01
        </span>
      
          <h2 className="text-lg font-semibold text-[#193D32]">
            Add your document
          </h2>
        
      </div>

      {/* Document input card */}
      <div className="">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid h-12 w-full grid-cols-2 rounded-xl bg-[#F7F8F5] p-1">
            <TabsTrigger value="upload" className="gap-2 rounded-lg h-10 text-sm data-[state=active]:bg-white data-[state=active]:text-[#193D32] data-[state=active]:shadow-sm">
              <Upload size={16} />
              Upload document
            </TabsTrigger>

            <TabsTrigger value="paste" className="gap-2 rounded-lg h-10 text-sm data-[state=active]:bg-white data-[state=active]:text-[#193D32] data-[state=active]:shadow-sm">
              <ClipboardPaste size={16} />
              Paste text
            </TabsTrigger>
          </TabsList>

          {/* Upload tab */}
          <TabsContent value="upload" className="mt-5">
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C9D9CE] bg-[#F7F8F5] px-5 py-8 text-center transition-colors hover:border-[#477A62]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6EDE7] text-[#477A62]">
                <FileUp size={23} />
              </div>

              <h3 className="text-sm font-semibold text-[#193D32]">
                Drop your document here
              </h3>

              <p className="mt-2 text-xs text-[#64716A]">
                or browse files from your device
              </p>

              <Button className="mt-5 h-9 rounded-lg bg-[#193D32] px-5 text-xs font-semibold text-white hover:bg-[#285344]">
                <Upload size={15} className="mr-2" />
                Choose file
              </Button>

              <p className="mt-4 text-[11px] text-[#8A9890]">
                Supported formats: PDF, DOCX
              </p>
            </div>
          </TabsContent>

          {/* Paste text tab */}
          <TabsContent value="paste" className="mt-5 space-y-3">
            <Textarea
              placeholder="Paste your document content here..."
              className="min-h-[220px] resize-y rounded-xl border-[#DCE6DE] bg-[#F7F8F5] p-4 text-sm text-[#193D32] placeholder:text-[#9AA69F] focus-visible:ring-[#477A62]"
            />

            <p className="text-right text-xs text-[#8A9890]">
              Paste your text directly into the editor.
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default AddDocument;
