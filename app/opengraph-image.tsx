import { ImageResponse } from "next/og";

export const alt = "Andrew Fesenko, computer engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					background: "#f7f4ee",
					color: "#1f1b16",
					padding: 80,
					fontFamily: "Georgia, serif",
				}}
			>
				<div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#706759", fontFamily: "monospace" }}>
					<span>Build traveler</span>
					<span>Part AF-2027 · Rev C</span>
				</div>
				<div style={{ display: "flex", flexDirection: "column" }}>
					<div style={{ fontSize: 88, lineHeight: 1.05 }}>Andrew Fesenko</div>
					<div style={{ fontSize: 36, marginTop: 24, color: "#5e554a", fontFamily: "sans-serif" }}>
						Computer engineering, University of Florida, May 2027
					</div>
				</div>
				<div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#b4441a", fontFamily: "monospace" }}>
					<div style={{ width: 14, height: 14, border: "2px dashed #b4441a" }} />
					Next station: product or program role
				</div>
			</div>
		),
		size
	);
}
