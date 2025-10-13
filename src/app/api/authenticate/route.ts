// app/api/moneygram/auth/route.ts
import { PrivyClient } from "@privy-io/node";
import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
  const privy = new PrivyClient({
    appId: process.env.NEXT_PUBLIC_PRIVY_APP_ID!,
    appSecret: process.env.NEXT_PUBLIC_PRIVY_APP_SECRET!,
  });

  const MG_AUTH_URL = "https://extstellar.moneygram.com/stellaradapterservice/auth";
  const ACCOUNT = "GAZQWRXSVB5HVDISYKYTD4PK2GXRKPLL7XPJSRLFJAF6PUBQ7Y4DBY3D";
  const CLIENT_DOMAIN = "warneracw-moneygram.tunnel.stripe.me";
  const USER_ID = "12345";

  const challengeUrl = `${MG_AUTH_URL}?account=${ACCOUNT}&memo=${USER_ID}&client_domain=${CLIENT_DOMAIN}`;
  const { data: challengeResp } = await axios.get(challengeUrl);

  console.log(challengeResp);

  // const { signed_payload } = await privy.wallets().rawSign("tekhulajwxoa9umtjqtoivmw", {
  //   payload: challengeResp.transaction,
  //   encoding: "base64",
  // });

  // const { data: authResp } = await axios.post(MG_AUTH_URL, {
  //   transaction: signed_payload,
  // });

  return NextResponse.json(challengeResp);
}
