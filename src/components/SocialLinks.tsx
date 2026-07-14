"use client";

import { motion } from "framer-motion";

type Props = {
  label?: string;
};

const links = [
  { label: "Instagram", href: "https://www.instagram.com/gabrielebiancoo_", icon: "bi-instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gabriele-bianco-685341341", icon: "bi-linkedin" },
  { label: "GitHub", href: "https://github.com/gabry2734", icon: "bi-github" },
];

export default function SocialLinks({ label }: Props) {
  return (
    <div>
      {label && (
        <h5 className="mb-4 text-sm font-normal text-white">
          {label}
        </h5>
      )}
      <div className="flex flex-wrap gap-4">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer me"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="text-2xl text-white transition-colors hover:text-white/70"
            aria-label={link.label}
          >
            <i className={link.icon} />
          </motion.a>
        ))}
      </div>
    </div>
  );
}
