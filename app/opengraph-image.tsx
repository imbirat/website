import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "Flux Code: your AI coding agent, on your desktop, shown in a dark app window.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function logoSvg(): Promise<string> {
  return readFile(join(process.cwd(), "public", "flux-code.svg"), "utf8");
}

export default async function OpenGraphImage() {
  const [fontFile, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets", "inter-regular.ttf")),
    logoSvg(),
  ]);

  const fontData = fontFile.buffer.slice(
    fontFile.byteOffset,
    fontFile.byteOffset + fontFile.byteLength,
  ) as ArrayBuffer;
  const logoData = `data:image/svg+xml;base64,${Buffer.from(logo).toString(
    "base64",
  )}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: "56px 64px",
          backgroundColor: "#050506",
          color: "#f4f3ef",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={logoData} width={34} height={34} alt="" />
          <div
            style={{
              display: "flex",
              marginLeft: 14,
              fontSize: 26,
              letterSpacing: "-0.01em",
            }}
          >
            Flux Code
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 620,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 56,
                lineHeight: 1.08,
                letterSpacing: "-0.038em",
              }}
            >
              <div style={{ display: "flex" }}>Your AI coding agent,</div>
              <div style={{ display: "flex", color: "#98968f" }}>
                on your desktop.
              </div>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 26,
                fontSize: 20,
                lineHeight: 1.5,
                color: "#a9a7a1",
              }}
            >
              Windows 10 and 11 · Bring your own AI provider
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 8,
                fontSize: 20,
                lineHeight: 1.5,
                color: "#8b8983",
              }}
            >
              Reads files, runs commands and builds projects.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 400,
              height: 330,
              border: "1px solid #262626",
              borderRadius: 16,
              backgroundColor: "#09090b",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 40,
                padding: "0 14px",
                borderBottom: "1px solid rgba(244,243,239,0.075)",
                backgroundColor: "#0b0b0e",
              }}
            >
              <img src={logoData} width={13} height={13} alt="" />
              <div style={{ display: "flex", marginLeft: 8, fontSize: 12 }}>
                Flux Code
              </div>
              <div
                style={{
                  display: "flex",
                  marginLeft: 8,
                  fontSize: 11,
                  color: "#8b8983",
                }}
              >
                / pulse-ui
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginLeft: "auto",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 8,
                    height: 1,
                    backgroundColor: "#6f6e69",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    width: 7,
                    height: 7,
                    marginLeft: 14,
                    border: "1px solid #6f6e69",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    marginLeft: 14,
                    fontSize: 12,
                    color: "#6f6e69",
                  }}
                >
                  ×
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "14px 18px 12px",
              }}
            >
              <div style={{ display: "flex", fontSize: 9, color: "#8b8983" }}>
                You
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 5,
                  fontSize: 12,
                  lineHeight: 1.5,
                  color: "#d8d6d0",
                }}
              >
                Add password auth and run it locally.
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: 12,
                  border: "1px solid #262626",
                  borderRadius: 9,
                  backgroundColor: "#0c0c0e",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    height: 30,
                    padding: "0 10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "#d9b072",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      marginLeft: 7,
                      fontSize: 10,
                      color: "#a9a7a1",
                    }}
                  >
                    Running
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginLeft: 6,
                      fontSize: 10,
                      color: "#f4f3ef",
                    }}
                  >
                    npm install
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginLeft: "auto",
                      fontSize: 9,
                      color: "#8b8983",
                    }}
                  >
                    4.2s
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "8px 10px",
                    borderTop: "1px solid rgba(244,243,239,0.075)",
                    backgroundColor: "#08080a",
                    fontSize: 9,
                    lineHeight: 1.9,
                    color: "#a9a7a1",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    added 128 packages in 4.2s
                  </div>
                  <div style={{ display: "flex" }}>
                    <span style={{ color: "#74d9a3" }}>+</span>
                    <span style={{ marginLeft: 4 }}>created lib/auth.ts</span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: "auto",
                  border: "1px solid #262626",
                  borderRadius: 9,
                  height: 34,
                  padding: "0 10px",
                  backgroundColor: "#0e0e10",
                }}
              >
                <div style={{ display: "flex", fontSize: 10, color: "#7c7a74" }}>
                  Ask Flux Code to change something
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 20,
                    height: 20,
                    marginLeft: "auto",
                    borderRadius: 6,
                    backgroundColor: "#f4f3ef",
                    color: "#08080a",
                    fontSize: 12,
                  }}
                >
                  &gt;
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 26,
                padding: "0 14px",
                borderTop: "1px solid rgba(244,243,239,0.075)",
                backgroundColor: "#08080a",
                fontSize: 9,
                color: "#8b8983",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: "#74d9a3",
                }}
              />
              <div style={{ display: "flex", marginLeft: 6, color: "#a9a7a1" }}>
                Ready
              </div>
              <div style={{ display: "flex", marginLeft: 14 }}>Ask mode</div>
              <div style={{ display: "flex", marginLeft: "auto" }}>Local</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Inter",
          data: fontData,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
