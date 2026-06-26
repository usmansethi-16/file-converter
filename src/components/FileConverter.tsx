import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  File,
  ArrowRight,
  Download,
  Loader2,
  Image as ImageIcon,
  Video,
  Music,
  FileAudio,
  X,
  Link,
} from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "motion/react";

import { Button } from "./ui/Button";
import {
  uploadFile,
  uploadUrl,
  convertFile,
  getDownloadUrl,
} from "../api/client";

const FORMATS = {
  image: ["png", "jpg", "jpeg", "webp"],
  video: ["mp4", "mov", "avi", "webm", "mkv"],
  audio: ["mp3", "wav", "ogg", "aac", "flac"],
};

export default function FileConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedData, setUploadedData] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [targetFormat, setTargetFormat] = useState<string>("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const [inputMode, setInputMode] = useState<"file" | "url">("file");
  const [urlInput, setUrlInput] = useState("");

  // When MP4 to MP3 filter is selected, auto-select MP3 as target later
  useEffect(() => {
    if (uploadedData && activeFilter === "mp4-to-mp3") {
      setTargetFormat("mp3");
    }
  }, [uploadedData, activeFilter]);

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
      setUploadedData(null);
      setDownloadUrl(null);
      setTargetFormat(activeFilter === "mp4-to-mp3" ? "mp3" : "");
    }
  };

  const getAccept = (): Record<string, string[]> | undefined => {
    switch (activeFilter) {
      case "image":
        return { "image/*": FORMATS.image.map((ext) => `.${ext}`) };
      case "video":
        return { "video/*": FORMATS.video.map((ext) => `.${ext}`) };
      case "audio":
        return { "audio/*": FORMATS.audio.map((ext) => `.${ext}`) };
      case "mp4-to-mp3":
        return { "video/mp4": [".mp4"] };
      default:
        return undefined;
    }
  };

  const dropzoneOptions: any = {
    onDrop,
    maxFiles: 1,
    accept: getAccept(),
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone(dropzoneOptions);

  const handleUpload = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    try {
      const res = await uploadFile(selectedFile);
      if (res.success) {
        setUploadedData(res.data);
        toast.success("File uploaded successfully!");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleUrlUpload = async () => {
    if (!urlInput) {
      toast.error("Please enter a valid URL");
      return;
    }
    setIsUploading(true);
    try {
      const res = await uploadUrl(urlInput);
      if (res.success) {
        setUploadedData(res.data);
        // We set selectedFile to a fake file just to reuse the UI logic
        setSelectedFile(
          new window.File([], res.data.filename, {
            type: res.data.mimetype,
          }),
        );
        toast.success("File fetched successfully!");
        setUrlInput("");
      }
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Failed to fetch file from URL",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleConvert = async () => {
    if (!uploadedData || !targetFormat) return;
    setIsConverting(true);
    try {
      const ext = uploadedData.filename.split(".").pop()?.toLowerCase();
      const res = await convertFile(uploadedData.id, ext, targetFormat);
      if (res.success) {
        const url = getDownloadUrl(res.data.convertedId, targetFormat);
        setDownloadUrl(url);
        toast.success("Conversion complete!");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Conversion failed");
    } finally {
      setIsConverting(false);
    }
  };

  const reset = () => {
    setSelectedFile(null);
    setUploadedData(null);
    setTargetFormat(activeFilter === "mp4-to-mp3" ? "mp3" : "");
    setDownloadUrl(null);
  };

  const getAvailableFormats = () => {
    if (!selectedFile) return Object.values(FORMATS).flat();

    const ext = selectedFile.name.split(".").pop()?.toLowerCase() || "";

    if (FORMATS.image.includes(ext))
      return FORMATS.image.filter((e) => e !== ext);
    if (FORMATS.video.includes(ext))
      return [...FORMATS.video.filter((e) => e !== ext), ...FORMATS.audio];
    if (FORMATS.audio.includes(ext))
      return FORMATS.audio.filter((e) => e !== ext);

    return Object.values(FORMATS).flat();
  };

  const availableFormats = getAvailableFormats();

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Filter Tabs */}
      {!selectedFile && (
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <Button
            variant={activeFilter === "all" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter("all")}
            className="rounded-full"
          >
            All Formats
          </Button>
          <Button
            variant={activeFilter === "image" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter("image")}
            className="rounded-full"
          >
            <ImageIcon className="w-4 h-4 mr-2" /> Images
          </Button>
          <Button
            variant={activeFilter === "video" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter("video")}
            className="rounded-full"
          >
            <Video className="w-4 h-4 mr-2" /> Video
          </Button>
          <Button
            variant={activeFilter === "audio" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter("audio")}
            className="rounded-full"
          >
            <Music className="w-4 h-4 mr-2" /> Audio
          </Button>
          <Button
            variant={activeFilter === "mp4-to-mp3" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter("mp4-to-mp3")}
            className="rounded-full"
          >
            <FileAudio className="w-4 h-4 mr-2" /> MP4 to MP3
          </Button>
        </div>
      )}

      <div className="bg-surface border border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        <AnimatePresence mode="wait">
          {!selectedFile ? (
            <motion.div
              key="input-section"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 w-full max-w-sm mx-auto">
                <button
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${inputMode === "file" ? "bg-zinc-800 text-text shadow" : "text-muted hover:text-text"}`}
                  onClick={() => setInputMode("file")}
                >
                  Local File
                </button>
                <button
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${inputMode === "url" ? "bg-zinc-800 text-text shadow" : "text-muted hover:text-text"}`}
                  onClick={() => setInputMode("url")}
                >
                  From URL
                </button>
              </div>

              {inputMode === "file" ? (
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? "border-primary bg-primary/5"
                      : "border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900/50"
                  }`}
                >
                  <input {...getInputProps()} />
                  <UploadCloud className="w-12 h-12 text-muted mx-auto mb-4" />
                  <p className="text-lg font-medium text-text">
                    Drag & drop your file here
                  </p>
                  <p className="text-sm text-muted mt-2">
                    or click to browse from your computer
                  </p>
                  {activeFilter === "mp4-to-mp3" && (
                    <p className="text-sm text-primary mt-2">
                      Only MP4 files are accepted for this action.
                    </p>
                  )}
                  <p className="text-xs text-muted mt-4">
                    Up to 100MB supported
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4 max-w-lg mx-auto">
                  <div className="relative">
                    <Link className="w-5 h-5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      placeholder="Paste a direct link to the file..."
                      className="w-full h-12 bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUrlUpload();
                      }}
                    />
                  </div>
                  <Button
                    className="w-full h-12"
                    onClick={handleUrlUpload}
                    disabled={isUploading || !urlInput}
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Fetching File...
                      </>
                    ) : (
                      "Fetch File"
                    )}
                  </Button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="file-details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
                  <File className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text truncate">
                    {targetFormat ? (() => {
                      const originalName = uploadedData?.originalName || selectedFile.name;
                      const lastDotIndex = originalName.lastIndexOf(".");
                      const nameWithoutExt = lastDotIndex !== -1 ? originalName.substring(0, lastDotIndex) : originalName;
                      return `${nameWithoutExt}.${targetFormat}`;
                    })() : selectedFile.name}
                  </p>
                  <p className="text-xs text-muted">
                    {(((uploadedData?.size || selectedFile.size) || 0) / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                {!isUploading && !isConverting && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted hover:text-danger hover:bg-danger/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      reset();
                    }}
                    title="Remove file"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {!uploadedData ? (
                <Button
                  className="w-full h-12 text-base"
                  onClick={handleUpload}
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    "Upload File"
                  )}
                </Button>
              ) : !downloadUrl ? (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4 items-end">
                    <div className="flex-1 w-full space-y-2">
                      <label className="text-sm font-medium text-muted">
                        Convert to:
                      </label>
                      <select
                        className="w-full h-12 bg-zinc-900 border border-zinc-800 rounded-lg px-4 text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={targetFormat}
                        onChange={(e) => setTargetFormat(e.target.value)}
                      >
                        <option value="" disabled>
                          Select output format
                        </option>
                        {FORMATS.image.some((fmt) =>
                          availableFormats.includes(fmt),
                        ) && (
                          <optgroup label="Images">
                            {FORMATS.image
                              .filter((fmt) => availableFormats.includes(fmt))
                              .map((fmt) => (
                                <option key={fmt} value={fmt}>
                                  {fmt.toUpperCase()}
                                </option>
                              ))}
                          </optgroup>
                        )}
                        {FORMATS.video.some((fmt) =>
                          availableFormats.includes(fmt),
                        ) && (
                          <optgroup label="Video">
                            {FORMATS.video
                              .filter((fmt) => availableFormats.includes(fmt))
                              .map((fmt) => (
                                <option key={fmt} value={fmt}>
                                  {fmt.toUpperCase()}
                                </option>
                              ))}
                          </optgroup>
                        )}
                        {FORMATS.audio.some((fmt) =>
                          availableFormats.includes(fmt),
                        ) && (
                          <optgroup label="Audio">
                            {FORMATS.audio
                              .filter((fmt) => availableFormats.includes(fmt))
                              .map((fmt) => (
                                <option key={fmt} value={fmt}>
                                  {fmt.toUpperCase()}
                                </option>
                              ))}
                          </optgroup>
                        )}
                      </select>
                    </div>
                    <Button
                      className="h-12 px-8 w-full sm:w-auto"
                      onClick={handleConvert}
                      disabled={!targetFormat || isConverting}
                    >
                      {isConverting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Convert <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
                  <Button
                    className="w-full h-12"
                    onClick={async () => {
                      if (!downloadUrl) return;
                      try {
                        const response = await fetch(downloadUrl);
                        if (!response.ok) {
                          const errorData = await response
                            .json()
                            .catch(() => null);
                          throw new Error(
                            errorData?.message || "Download failed",
                          );
                        }
                        const blob = await response.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;

                        const originalName =
                          uploadedData?.originalName || selectedFile.name || "file";
                        const lastDotIndex = originalName.lastIndexOf(".");
                        const nameWithoutExt =
                          lastDotIndex !== -1
                            ? originalName.substring(0, lastDotIndex)
                            : originalName;

                        a.download = `${nameWithoutExt}.${targetFormat}`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        window.URL.revokeObjectURL(url);
                      } catch (err: any) {
                        toast.error(err.message || "Failed to download file");
                      }
                    }}
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download File
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-12"
                    onClick={reset}
                  >
                    Convert Another
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
