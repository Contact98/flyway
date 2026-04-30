export const config = {
  runtime: "edge",
};

const wAcKyBaSe = (process.env.TARGET_DOMAIN || "").replace(/\/$/, "");

const sTrIpMe = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-forwarded-port",
]);

export default async function xyZ9(p) {
  if (!wAcKyBaSe) {
    return new Response("Misconfigured: TARGET_DOMAIN is not set", { status: 500 });
  }

  try {
    const uRl99 = new URL(p.url);
    const tArGeT = wAcKyBaSe + uRl99.pathname + uRl99.search;

    const hdrsX = new Headers();
    let ipWtf = null;
    for (const [a, b] of p.headers) {
      const c = a.toLowerCase();
      if (sTrIpMe.has(c)) continue;
      if (c.startsWith("x-vercel-")) continue;
      if (c === "x-real-ip") { ipWtf = b; continue; }
      if (c === "x-forwarded-for") { if (!ipWtf) ipWtf = b; continue; }
      hdrsX.set(c, b);
    }
    if (ipWtf) hdrsX.set("x-forwarded-for", ipWtf);

    const mEtHoD = p.method;
    const hAsBoDy = mEtHoD !== "GET" && mEtHoD !== "HEAD";

    const fEtChOpTs = {
      method: mEtHoD,
      headers: hdrsX,
      redirect: "manual",
    };
    if (hAsBoDy) {
      fEtChOpTs.body = p.body;
      fEtChOpTs.duplex = "half";
    }

    const uPsTrEaM = await fetch(tArGeT, fEtChOpTs);

    const rEsHdRs = new Headers();
    for (const [d, e] of uPsTrEaM.headers) {
      if (d.toLowerCase() === "transfer-encoding") continue;
      rEsHdRs.set(d, e);
    }

    return new Response(uPsTrEaM.body, {
      status: uPsTrEaM.status,
      headers: rEsHdRs,
    });
  } catch (fOoBaR) {
    return new Response("Bad Gateway: Tunnel Failed", { status: 502 });
  }
}