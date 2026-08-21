import { motion } from "framer-motion";

const EASE_OUT = [0.16, 1, 0.3, 1];

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 44,
  as = "div",
  ...rest
}) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}
