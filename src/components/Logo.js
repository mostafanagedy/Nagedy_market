import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const brand = {
    purple: "#3B1BB3",
    purpleDark: "#2A1596",
    gold: "#F4A100",
    white: "#FFFFFF",
};
export function NajdiLogo({ type = "lockup", size = 36, invert = false, className, label, fillColor, textColor, }) {
    const fill = fillColor ?? (invert ? brand.white : brand.gold);
    const word = label ?? "Nagedy";
    const finalTextColor = textColor ?? (invert ? brand.white : "currentColor");
    return (_jsxs("div", { className: `flex items-center gap-2 ${className ?? ""}`, "aria-label": word, children: [_jsx("svg", { width: size, height: size, viewBox: "0 0 128 128", role: "img", "aria-label": "Najdi monogram", children: _jsxs("g", { fill: fill, children: [_jsx("path", { d: "M18 22 L64 10 L64 84 Q64 87 62 89 L34 114 Q32.5 115.5 31 115.5 Q28.5 115.5 28.5 112.5 L28.5 46 L18 35 Z" }), _jsx("path", { d: "M74 22 L102 12 L112 22 L112 84 Q112 86.5 110.5 88.5 L82 116 L74 123 Z" }), _jsx("rect", { x: "66", y: "40", width: "8", height: "22", rx: "2", transform: "skewX(-15)" })] }) }), type === "lockup" && (_jsx("span", { className: "font-extrabold tracking-tight", style: { color: finalTextColor }, children: word }))] }));
}
export default NajdiLogo;
