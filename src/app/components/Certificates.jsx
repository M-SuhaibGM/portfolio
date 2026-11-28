"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AcademicCapIcon, XMarkIcon, MagnifyingGlassPlusIcon } from "@heroicons/react/24/outline";
import RevealText from "./RevealText";

const certs = [
  { id: 1, title: 'Intership Certificate', provider: 'Software House', thumbnail: '/pic1.jpg' },
  { id: 2, title: 'Udemy Course Certificate', provider: 'Web Development Bootcamp', thumbnail: '/udamy.jpg' },
  { id: 3, title: 'SoloLearn Course Certificate', provider: 'Web Development ', thumbnail: '/sololearn.jpg' },
  { id: 4, title: 'ScholarHat Course Certificate', provider: 'React JS', thumbnail: '/scholarhat_page-0001.jpg' },
  { id: 5, title: 'ScholarHat Course Certificate', provider: 'Node JS', thumbnail: '/Nodejs.jpg' },
  { id: 6, title: 'SimpliLearn Course Certificate', provider: 'TypeScript', thumbnail: '/typescript.jpg' },
];

const CertificatesSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="py-20 px-4">
      <div className="flex flex-col items-center mb-12">
        <div className="flex items-center gap-2 mb-4">
          <AcademicCapIcon className="w-6 h-6 text-theme-muted" />
          <span className="text-sm font-bold uppercase tracking-widest text-theme-muted">Achievements</span>
        </div>
        <RevealText
          as="h2"
          className="text-4xl md:text-5xl font-black text-theme-text tracking-tighter text-center"
        >
          Certifications
        </RevealText>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {certs.map((cert) => (
          <motion.div
            key={cert.id}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedCert(cert)}
            className="group cursor-pointer relative rounded-2xl overflow-hidden bg-theme-bg border border-theme-border shadow-sm hover:shadow-[0_12px_40px_rgb(var(--theme-accent)/0.10)] hover:border-theme-border-h transition-all"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={cert.thumbnail}
                alt={cert.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <MagnifyingGlassPlusIcon className="w-10 h-10 text-white" />
              </div>
            </div>

            <div className="p-4 bg-theme-bg">
              <h3 className="font-bold text-theme-text truncate">{cert.title}</h3>
              <p className="text-xs text-theme-muted mt-1">{cert.provider}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 bg-theme-accent/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full bg-theme-bg rounded-2xl overflow-hidden shadow-2xl border border-theme-border"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black text-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:flex-row h-full max-h-[85vh]">
                <div className="flex-1 bg-theme-muted-bg/30 dark:bg-theme-surface flex items-center justify-center overflow-hidden">
                  <Image
                    src={selectedCert.thumbnail}
                    alt={selectedCert.title}
                    width={1600}
                    height={1200}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="w-auto h-auto max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="p-8 md:w-80 flex flex-col justify-center bg-theme-bg">
                  <h3 className="text-2xl font-black text-theme-text leading-tight">
                    {selectedCert.title}
                  </h3>
                  <p className="text-theme-muted font-bold mt-2 uppercase text-xs tracking-widest">
                    {selectedCert.provider}
                  </p>
                  <div className="mt-8 pt-8 border-t border-theme-border">
                    <p className="text-sm text-theme-muted italic">
                      &quot;Verified credential earned for demonstrating professional proficiency in the field.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificatesSection;
