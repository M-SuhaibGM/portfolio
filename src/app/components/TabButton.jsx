import React from "react";
import { motion } from "framer-motion";

const variants = {
  default: { width: 0 },
  active: { width: "calc(100% - 0.75rem)" },
};

const TabButton = ({ active, selectTab, children }) => {
  const buttonClasses = active
    ? "text-theme-subtext dark:text-theme-text"
    : "text-theme-muted";

  return (
    <button onClick={selectTab} className="min-h-[44px] pt-2 text-left">
      <p className={`mr-3 font-semibold hover:text-theme-subtext dark:hover:text-theme-text transition-colors ${buttonClasses}`}>
        {children}
      </p>
      <motion.div
        animate={active ? "active" : "default"}
        variants={variants}
        className="h-1 bg-theme-accent mt-2 mr-3 rounded-full"
      />
    </button>
  );
};

export default TabButton;
