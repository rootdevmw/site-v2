import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { church } from "@/config/church";
import { sail2027 as sail } from "@/config/sail-2027";

export const runtime = "nodejs";
export const revalidate = 86400;
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ card: string }> },
) {
  const { card } = await params;
  if (!["church", "sail-2027"].includes(card))
    return new Response("Not found", { status: 404 });
  const event = card === "sail-2027";
  const logo = await readFile(
    path.join(
      process.cwd(),
      "public",
      event
        ? "sail-2027/SAIL-2027-FULL-LOGO.png"
        : "web-app-manifest-512x512.png",
    ),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: event ? "#fcf6dc" : "#f8f4ed",
          padding: "58px",
          gap: "48px",
          borderBottom: `18px solid ${event ? "#b80054" : "#a65014"}`,
          alignItems: "center",
        }}
      >
        {/* An existing logo is embedded unchanged; this is a code-rendered sharing card. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={event ? 370 : 230}
          height={event ? 370 : 230}
          alt=""
          style={{
            objectFit: "contain",
            background: "white",
            borderRadius: "24px",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontSize: 23,
              color: event ? "#b80054" : "#a65014",
              marginBottom: 20,
            }}
          >
            {event
              ? "SOUTHERN AFRICA INTERNATIONAL LECTURESHIP"
              : "BLANTYRE, MALAWI"}
          </div>
          <div
            style={{
              fontSize: event ? 76 : 58,
              color: "#263238",
              fontWeight: 700,
              lineHeight: 1.08,
            }}
          >
            {event ? "SAIL 2027" : "Church of Christ at Red Cross"}
          </div>
          <div style={{ fontSize: 31, color: "#263238", marginTop: 24 }}>
            {event ? sail.theme : "A church family. A place to belong."}
          </div>
          <div style={{ fontSize: 24, color: "#5e625d", marginTop: 24 }}>
            {event ? sail.dates : "Worship · Scripture · Fellowship · Service"}
          </div>
          <div style={{ fontSize: 24, color: "#5e625d", marginTop: 10 }}>
            {event
              ? `${sail.venue}, ${sail.town}, ${sail.country}`
              : church.siteUrl.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
