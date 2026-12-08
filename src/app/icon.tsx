import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#5b4cf0,#8f84ff)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
          <path d="M16 26c-6 0-10-4-10-9 0-4 3-8 10-11 7 3 10 7 10 11 0 5-4 9-10 9Z" />
          <path d="M16 26V8M16 26l-5-14M16 26l5-14" />
        </svg>
      </div>
    ),
    size
  );
}
