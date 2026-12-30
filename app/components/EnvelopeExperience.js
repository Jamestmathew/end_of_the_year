"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Download, FileText, RotateCcw, Sparkles, X } from "lucide-react";
import { useState } from "react";

// Replace this file with the supplied PDF. Keep the filename to avoid changing the component.
const PDF_SRC = "/letters/jetintel-letter.pdf";
const DEFAULT_PUBLIC_PATH = "/letter/winners-youth-corpers-fellowship-7f4c9a2d";

export default function EnvelopeExperience({ publicPath = DEFAULT_PUBLIC_PATH }) {
  const [stage, setStage] = useState("sealed");
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();
  const isBusy = stage === "opening";
  const shareUrl = typeof window === "undefined" ? publicPath : `${window.location.origin}${publicPath}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`You've received a letter from Winners Youth Corpers Fellowship: ${shareUrl}`)}`;

  const openEnvelope = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => setStage("revealed"), reduceMotion ? 120 : 1450);
  };

  const closeLetter = () => {
    if (isBusy) return;
    setStage("sealed");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const transition = reduceMotion ? { duration: 0.01 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className={`envelope-experience ${stage}`}>
      <AnimatePresence mode="wait">
        {stage !== "revealed" ? (
          <motion.div key="envelope-stage" className="envelope-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}>
            <div className="sealed-content">
            <p className="organization-name">Winners Youth Corpers Fellowship</p>
            <button type="button" className="envelope-button" onClick={openEnvelope} disabled={isBusy} aria-label={isBusy ? "Opening your letter" : "Open your letter"}>
              <span className="envelope-hint"><Sparkles size={14} />{isBusy ? "Opening your letter" : "You’ve received a letter"}</span>
              <span className="envelope-scene">
                <motion.span className="paper-in-envelope" animate={stage === "opening" ? { y: -105, rotate: -1 } : { y: 0, rotate: 0 }} transition={{ ...transition, duration: reduceMotion ? 0.01 : 1.05 }}><img className="letterhead-preview" src="/letters/gideonites-letterhead.jpeg" alt="Gideonites Corpers Fellowship letterhead" /></motion.span>
                <span className="envelope-body" />
                <motion.span className="envelope-flap" animate={stage === "opening" ? { rotateX: -180 } : { rotateX: 0 }} transition={{ ...transition, duration: reduceMotion ? 0.01 : 0.9 }} />
                <span className="envelope-pocket" />
                <span className="envelope-seal"><img src="/letters/gidomites-m633-army.jpeg" alt="Gidomites M633 Army" /></span>
              </span>
              <span className="envelope-cta">{isBusy ? "One moment…" : "Open your letter"}<ArrowLeft size={15} className="envelope-arrow" /></span>
            </button>
            {stage === "opening" && <motion.div className="envelope-burst" initial={{ opacity: 0, scale: 0.35, rotate: -12 }} animate={{ opacity: [0, 1, 0], scale: [0.35, 1.05, 1.45], rotate: [-12, 5, 16] }} transition={{ duration: reduceMotion ? 0.01 : 1.25, ease: "easeOut" }} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} style={{ "--burst-angle": String(index * 30) + "deg" }} />)}</motion.div>}
            <div className="share-section" aria-label="Share this letter"><span className="share-label">Share this letter</span><div className="share-actions"><button type="button" className="share-button" onClick={copyLink}>{copied ? "Link copied!" : "Copy Letter Link"}</button><a className="share-button whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a></div></div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="letter-stage" className="letter-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}>
            <div className="letter-toolbar"><button type="button" className="back-link letter-back" onClick={closeLetter}><ArrowLeft size={15} />Back to envelope</button><button type="button" className="letter-close" onClick={closeLetter} aria-label="Close letter"><X size={16} /></button></div>
            <motion.div className="pdf-frame" initial={{ y: 38, scale: 0.96 }} animate={{ y: 0, scale: 1 }} transition={{ ...transition, duration: reduceMotion ? 0.01 : 0.8 }}>
              <iframe src={`${PDF_SRC}#view=FitH&toolbar=0&navpanes=0`} title="Winners Youth Corpers Fellowship letter" loading="eager" />
              <div className="pdf-fallback"><FileText size={24} /><strong>Winners Youth Corpers Fellowship letter</strong><span>Place the supplied file at <code>public/letters/jetintel-letter.pdf</code>.</span></div>
            </motion.div>
            <div className="letter-actions"><a className="letter-download" href={PDF_SRC} download="Gideonites_End_of_Year_Appreciation_Letter.pdf"><Download size={14} />Download PDF</a></div>
            <p className="letter-mobile-note"><RotateCcw size={13} />Pinch or scroll to read the full letter</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
