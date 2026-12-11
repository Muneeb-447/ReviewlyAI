
"use client";

import { useState, useRef } from "react";
import { X, FileText, Upload, ClipboardPaste, FileUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import useReviewStore from "@/store/reviewStore";

const AddDocument = () => {
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  // Zustand states
  const selectedFile = useReviewStore((state) => state.selectedFile);
  const pastedText = useReviewStore((state) => state.pastedText);
  const inputMode = useReviewStore((state) => state.inputMode);

  // Zustand actions
  const setSelectedFile = useReviewStore((state) => state.setSelectedFile);
  const setPastedText = useReviewStore((state) => state.setPastedText);
  const setInputMode = useReviewStore((state) => state.setInputMode);

  // console.log(pastedText)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return;

    const allowedExtensions = ["pdf", "docx"];
    const extension = file.name.split(".").pop().toLowerCase();
    console.log(file.name)

    if (!allowedExtensions.includes(extension)) {
      setError("Please select a PDF or DOCX file.");
      setSelectedFile(null);
      e.target.value = "";
      return;
    }

    setError("");
    setSelectedFile(file);
  }

  const removeFile = () => {
    setSelectedFile(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

    const handleTabChange = (value) => {
    setInputMode(value);
    setError("");
  };

  return (
    <section className="min-w-0 space-y-5 rounded-2xl border border-[#DCE6DE] bg-white p-4 shadow-sm sm:p-5">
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
        <Tabs value={inputMode} onValueChange={handleTabChange}>
          <TabsList className="grid h-12 w-full grid-cols-2 rounded-xl bg-[#F7F8F5] p-1">

            <TabsTrigger value="upload" className="h-10 gap-1 rounded-lg px-1 text-xs data-[state=active]:bg-white data-[state=active]:text-[#193D32] data-[state=active]:shadow-sm sm:gap-2 sm:px-2 sm:text-sm">
              <Upload size={15} />
              Upload document
            </TabsTrigger>

            <TabsTrigger value="paste" className="h-10 gap-1 rounded-lg px-1 text-xs data-[state=active]:bg-white data-[state=active]:text-[#193D32] data-[state=active]:shadow-sm sm:gap-2 sm:px-2 sm:text-sm">
              <ClipboardPaste size={15} />
              Paste text
            </TabsTrigger>
          </TabsList>

          {/* Upload tab */}
          <TabsContent value="upload" className="mt-5">
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C9D9CE] bg-[#F7F8F5] px-4 py-8 text-center transition-colors hover:border-[#477A62] sm:min-h-[350px] sm:px-5">
              <div className="mb-4 flex h-15 w-15 items-center justify-center rounded-2xl bg-[#E6EDE7] text-[#477A62]">
                <FileUp size={33} />
              </div>

              <h3 className="text-base font-semibold text-[#193D32]">
                Drop your document here
              </h3>

              <p className="mt-2 text-sm text-[#64716A]">
                or browse files from your device
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              <Button type="button" onClick={() => { fileInputRef.current?.click() }} className="mt-5 h-11 rounded-lg bg-[#193D32] px-6.5 text-xs font-semibold text-white hover:bg-[#285344]" >
                <Upload size={15} className="mr-2" />
                Choose file
              </Button>

              <p className="mt-4 text-[12px] text-[#8A9890]">
                Supported formats: PDF, DOCX
              </p>
            </div>
          </TabsContent>

          {/* Paste text tab */}
          <TabsContent value="paste" className="mt-5 space-y-3">
            <Textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste your document content here..."
              className="min-h-[240px] resize-y rounded-xl border-[#DCE6DE] bg-[#F7F8F5] p-4 text-sm text-[#193D32] placeholder:text-[#9AA69F] focus-visible:ring-[#477A62] sm:min-h-[320px]"
            />

            <p className="text-right text-xs text-[#8A9890]">
              Paste your text directly into the editor.
            </p>
          </TabsContent>

          {selectedFile && (
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#DCE6DE] bg-[#F7F8F5] p-3">
              <div className="flex min-w-0 items-center gap-3">
                <FileText size={20} className="shrink-0 text-[#477A62]" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#193D32]">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-[#8A9890]">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="ml-3 rounded-lg p-2 text-[#64716A] hover:bg-[#E6EDE7] hover:text-[#193D32]"
                aria-label="Remove selected file"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </Tabs>
      </div>
    </section>
  );
};

export default AddDocument;
