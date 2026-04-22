type Props = {
  src: string;
  alt?: string;
  size?: number;
  ring?: boolean;
  verified?: boolean;
  className?: string;
};

export default function Avatar({ src, alt = "", size = 48, ring = false, verified = false, className = "" }: Props) {
  return (
    <div
      className={`relative inline-block ${ring ? "p-[2px] rounded-full bg-gradient-to-br from-primary to-accent" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="rounded-full object-cover bg-slate-100 w-full h-full"
        loading="lazy"
      />
      {verified && (
        <span
          aria-label="Vérifié"
          className="absolute -right-0.5 -bottom-0.5 w-5 h-5 rounded-full bg-primary border-2 border-white flex items-center justify-center text-white text-[9px] font-bold"
        >
          ✓
        </span>
      )}
    </div>
  );
}
