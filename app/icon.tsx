import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "32px",
          height: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #ffe4ef 0%, #fff1f7 48%, #fce7ff 100%)",
          borderRadius: "9px",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Mountain */}
          <path
            d="M3 22L10 8L14.5 15L17 11L25 22H3Z"
            fill="#fff7fb"
            stroke="#f43f5e"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Snow cap */}
          <path d="M10 8L11.8 11.5L10.3 11L8.8 12.8L10 8Z" fill="#fda4af" />
          {/* Heart top-right */}
          <path
            d="M22 7.5C22 6.4 21 5.5 19.8 5.5C19.1 5.5 18.5 5.8 18 6.3C17.5 5.8 16.9 5.5 16.2 5.5C15 5.5 14 6.4 14 7.5C14 9.2 18 12 18 12C18 12 22 9.2 22 7.5Z"
            fill="#f43f5e"
          />
          {/* Sparkle dots */}
          <circle cx="6" cy="6" r="1.2" fill="#fda4af" />
          <circle cx="24" cy="21" r="1" fill="#fb7185" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
