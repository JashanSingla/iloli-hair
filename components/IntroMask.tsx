"use client";

import { motion } from "framer-motion";

export default function IntroMask({ open }: { open: boolean }) {
  return (
    <motion.div
      className="intromask"
      initial={false}
      animate={{ height: open ? 0 : "100%" }}
      transition={{ height: { delay: open ? 1.25 : 0, duration: 0 } }}
    >
      <motion.div
        className="intromask__inner"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{
          duration: 0.5,
          delay: open ? 0.75 : 0,
          ease: "linear",
        }}
      >
        <motion.div
          className="intromask__logo"
          initial={false}
          animate={
            open
              ? { x: "-50%", y: "-120%", opacity: 0 }
              : { x: "-50%", y: "-60%", opacity: 1 }
          }
          transition={{
            x: { duration: 0 },
            y: { duration: 1, ease: [0.77, 0, 0.175, 1] },
            opacity: { duration: 0.5, ease: "linear" },
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- the original intro uses a plain SVG image */}
          <img
            className="intromask__logo__img"
            src="/images/logo.svg"
            width={188}
            height={96}
            alt=""
          />
          <div className="intromask__logo__grad" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
