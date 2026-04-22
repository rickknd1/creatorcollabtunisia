import { motion } from "framer-motion";

type Props = { size?: number; light?: boolean; animated?: boolean };

export default function Logo({ size = 48, light = false, animated = false }: Props) {
  const fill = light ? "white" : "#4F46E5";
  const stroke = light ? "white" : "white";
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      initial={animated ? { scale: 0.8, opacity: 0 } : false}
      animate={animated ? { scale: 1, opacity: 1 } : false}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CreatorCollab Tunisia"
    >
      <rect width="48" height="48" rx="14" fill={fill} />
      <path
        d="M12 22c3-3 6-3 9 0l3 3 3-3c3-3 6-3 9 0l-6 6c-2 2-6 2-8 0l-1-1-1 1c-2 2-6 2-8 0l-3-3z"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="17" cy="16" r="2" fill="#F75C5C" />
      <circle cx="31" cy="16" r="2" fill="#F75C5C" />
    </motion.svg>
  );
}
