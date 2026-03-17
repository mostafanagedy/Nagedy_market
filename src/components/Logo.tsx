import React from "react"

export const brand = {
  purple: "#3B1BB3",
  purpleDark: "#2A1596",
  gold: "#F4A100",
  white: "#FFFFFF",
}

export interface LogoProps {
  type?: "icon" | "lockup"
  size?: number
  invert?: boolean
  className?: string
  label?: string
  fillColor?: string
  textColor?: string
}

export function NajdiLogo({
  type = "lockup",
  size = 36,
  invert = false,
  className,
  label,
  fillColor,
  textColor,
}: LogoProps): React.ReactElement {
  const fill = fillColor ?? (invert ? brand.white : brand.gold)
  const word = label ?? "Nagedy"
  const finalTextColor = textColor ?? (invert ? brand.white : "currentColor")

  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`} aria-label={word}>
      <svg width={size} height={size} viewBox="0 0 128 128" role="img" aria-label="Najdi monogram">
        <g fill={fill}>
          <path d="M18 22 L64 10 L64 84 Q64 87 62 89 L34 114 Q32.5 115.5 31 115.5 Q28.5 115.5 28.5 112.5 L28.5 46 L18 35 Z" />
          <path d="M74 22 L102 12 L112 22 L112 84 Q112 86.5 110.5 88.5 L82 116 L74 123 Z" />
          <rect x="66" y="40" width="8" height="22" rx="2" transform="skewX(-15)" />
        </g>
      </svg>

      {type === "lockup" && (
        <span className="font-extrabold tracking-tight" style={{ color: finalTextColor }}>
          {word}
        </span>
      )}
    </div>
  )
}

export default NajdiLogo
