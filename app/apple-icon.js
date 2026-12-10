import { ImageResponse } from "next/og";

// iOS home-screen icon. Safari ignores SVG favicons for "Add to Home Screen",
// so this renders the same mark as a PNG at the size Apple asks for.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F3FBF",
        }}
      >
        {/* Inline SVG rather than a font glyph: ImageResponse ships no fonts by
            default, and a missing font renders as blank boxes. */}
        <svg width="88" height="124" viewBox="308 202 279 394">
          <polygon points="488,202 308,432 431,432 463,361" fill="#F9CB2E" />
          <polygon points="587,359 464,357 431,433 391,596" fill="#E9A520" />
        </svg>
      </div>
    ),
    size
  );
}
