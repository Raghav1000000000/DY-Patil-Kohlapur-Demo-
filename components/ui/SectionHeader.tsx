type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
  className = "",
}: Props) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""} ${className}`.trim()}>
      {/* Each child is its own scroll-reveal so they stagger on entry */}
      <span className="slabel reveal">{eyebrow}</span>
      <h2 className={`mt-1 text-heading-lg reveal delay-1 ${light ? "text-white" : "text-navy-700"}`}>
        {title}
      </h2>
      <div className={`${center ? "gbar-c" : "gbar"} reveal delay-2`} />
      {subtitle && (
        <p
          className={`max-w-2xl text-body-sm font-inter reveal delay-3 ${center ? "mx-auto" : ""} ${
            light ? "text-gray-300" : "text-gray-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
