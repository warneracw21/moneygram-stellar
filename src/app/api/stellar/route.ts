import { NextResponse } from "next/server";

export async function GET() {
  console.log("GET /api/stellar");
  const toml = `
VERSION = "2.7.0"
NETWORK_PASSPHRASE = "Test SDF Network ; September 2015"
SIGNING_KEY = "GAZQWRXSVB5HVDISYKYTD4PK2GXRKPLL7XPJSRLFJAF6PUBQ7Y4DBY3D"
ACCOUNTS = ["GAZQWRXSVB5HVDISYKYTD4PK2GXRKPLL7XPJSRLFJAF6PUBQ7Y4DBY3D"]
WEB_AUTH_ENDPOINT = "https://extstellar.moneygram.com/stellaradapterservice/auth"

[DOCUMENTATION]
ORG_NAME = "YourApp Sandbox"
ORG_URL = "https://warneracw-moneygram.tunnel.stripe.me"
ORG_DESCRIPTION = "Non-custodial wallet integration for MoneyGram ramps."
ORG_SUPPORT_EMAIL = "support@sandbox.yourapp.dev"
`;

  const res = new NextResponse(toml);
  res.headers.set("Content-Type", "text/plain");
  res.headers.set("Access-Control-Allow-Origin", "*"); // ✅ fixes CORS
  return res;
}