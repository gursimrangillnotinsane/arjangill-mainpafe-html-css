import QRCode from "qrcode";

/**
 * Server-rendered QR code as inline SVG (no image request, crisp at any size).
 * Medium error correction keeps it readable when printed or on a dim screen.
 */
export default async function QrCode({
  value,
  label,
  className = "",
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 1,
    color: { dark: "#0b0b0c", light: "#ffffff" },
  });
  return (
    <div
      role="img"
      aria-label={label}
      className={`[&>svg]:h-full [&>svg]:w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
