/** Brand lockup: logo mark (cropped from the existing logo) + wordmark. */
export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo-mark.png"
        alt=""
        width="36"
        height="36"
        className="h-9 w-9 rounded-md bg-white object-contain p-0.5"
      />
      <span className="text-lg font-bold tracking-tight text-text-primary">
        Abhigya <span className="text-accent-light">AI</span> <span className="text-highlight">Lab</span>
      </span>
    </span>
  )
}
