import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, X, Crop, CheckCircle, Image as ImageIcon } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function GymGallery() {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Custom file upload state
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filters = ["All", "Equipment", "Workout", "Transformation", "Community"];

  const filteredItems = activeFilter === "All"
    ? items
    : items.filter(item => item.category === activeFilter);

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    setUploadedFileName(file.name);
    setIsUploading(true);

    // Simulate upload delay for local state storage
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          const newGalleryItem: GalleryItem = {
            id: `user-g-${Date.now()}`,
            title: `Member Upload: ${file.name.split('.')[0]}`,
            category: "Transformation", // Defaults as transformation for gamified motivation
            image: e.target.result as string,
            description: "Simulated transformation file added by visitor."
          };
          setItems(prev => [newGalleryItem, ...prev]);
          setIsUploading(false);
          setUploadedFileName(null);
        }
      };
      reader.readAsDataURL(file);
    }, 1200);
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="gallery" className="py-24 bg-brand-dark relative overflow-hidden border-t border-zinc-800">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-brand-red bg-brand-red/5 border border-brand-red/35 rounded-none inline-block py-1.5 px-4">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter leading-none italic">
            KING CLUBS GALLERY & PROGRESS
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Take a visual tour of our heavy dumbbells inventory, heavy cages, workout session groups, and genuine local shredded transformation results.
          </p>
        </div>

        {/* Categories Tab and Upload Layout */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-zinc-800 pb-8 mb-12">
          
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-none text-xs font-mono uppercase tracking-widest transition-all duration-300 border ${
                  activeFilter === filter
                    ? "bg-brand-red text-white border-brand-red font-black"
                    : "bg-[#0e0e0e] text-gray-400 hover:bg-brand-gray hover:text-white border-zinc-805 border-zinc-800"
                }`}
                id={`gal-fn-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Gamified Transformation File Uploader */}
          <div className="w-full md:w-auto max-w-md">
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-none p-4 text-center transition-all duration-300 ${
                dragActive
                  ? "border-brand-gold bg-zinc-950/80 scale-102"
                  : "border-zinc-800 bg-[#0e0e0e] hover:border-zinc-700"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleChange}
                id="gallery-file-field"
              />

              {isUploading ? (
                <div className="flex flex-col items-center gap-2 py-2">
                  <div className="w-5 h-5 border-2 border-brand-red border-t-transparent animate-spin rounded-none"></div>
                  <p className="text-xs font-mono text-zinc-400">Appending {uploadedFileName} to local gallery...</p>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-red/5 text-brand-red rounded-none border border-brand-red/20">
                      <Upload className="h-4 w-4" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-black text-white uppercase tracking-wider">Share Your Transformation</p>
                      <p className="text-[10px] text-zinc-500 font-sans font-bold">Drag & drop or Click to add photo</p>
                    </div>
                  </div>
                  <button
                    onClick={onButtonClick}
                    type="button"
                    className="bg-zinc-900 hover:bg-zinc-800 text-gray-200 px-3 py-1.5 rounded-none text-[10px] font-mono tracking-widest uppercase border border-zinc-800 cursor-pointer"
                  >
                    Select File
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-[#0e0e0e] border border-zinc-805 border-zinc-800 rounded-none overflow-hidden aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
                id={`gal-item-${item.id}`}
              >
                {/* Main image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Overlay which shows on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[9px] font-mono font-black tracking-widest text-brand-gold bg-brand-gold/10 border border-brand-gold/30 py-0.5 px-2 rounded-none uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-display font-black text-white text-lg uppercase italic mt-1">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-zinc-300 text-xs font-sans">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Always-visible hover zoom indicator badge */}
                <div className="absolute top-4 right-4 bg-brand-dark/90 p-1.5 border border-zinc-800 rounded-none group-hover:scale-110 transition-transform">
                  <ImageIcon className="h-3.5 w-3.5 text-zinc-400" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
              id="gallery-lightbox"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 p-2 bg-brand-gray border border-zinc-800 text-white rounded-none hover:bg-brand-red transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>
              <motion.img
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                src={selectedImage}
                alt="Enlarged Fitnes King Gym Asset"
                className="max-w-full max-h-[85vh] object-contain rounded-none border border-zinc-800 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
