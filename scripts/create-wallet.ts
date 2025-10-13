import dotenv from 'dotenv';
dotenv.config({
  path: '.env.local',
});

import {PrivyClient} from '@privy-io/node';
import { Transaction, xdr, StrKey, Networks } from "@stellar/stellar-sdk";
import axios from 'axios';

const privy = new PrivyClient({
  appId: process.env.NEXT_PUBLIC_PRIVY_APP_ID!,
  appSecret: process.env.NEXT_PUBLIC_PRIVY_APP_SECRET!,
});

const SIGNING_WALLET_ID = "tekhulajwxoa9umtjqtoivmw";
const RECEIVING_WALLET_ID = "ijph7hqi0f6xk64k8d8dfbtk";

const signingWallet = await privy.wallets().get(SIGNING_WALLET_ID);
const receivingWallet = await privy.wallets().get(RECEIVING_WALLET_ID);


// const MG_AUTH_URL = "https://extstellar.moneygram.com/stellaradapterservice/auth"; // testnet
// const MG_SIGNING_KEY = "GCUZ6YLL5RQBTYLTTQLPCM73C5XAIUGK2TIMWQH7HPSGWVS2KJ2F3CHS"; // testnet public key
// const NETWORK_PASSPHRASE = "Test SDF Network ; September 2015";

// const challengeUrl = `https://extstellar.moneygram.com/stellaradapterservice/auth`;
// const { data: challenge } = await axios.get(challengeUrl);
// const { transaction } = challenge; // base64 XDR
// console.log("Received challenge:", transaction.slice(0, 60) + "...");

console.log({
  signingWallet,
  receivingWallet,
});

// const account = signingWallet.address;
// const client_domain="warneracw-moneygram.tunnel.stripe.me" // ✅ your ngrok or Stripe Tunnel domain

// const challengeUrl = `https://extstellar.moneygram.com/stellaradapterservice/auth?account=${account}&client_domain=${client_domain}`;

// // ✅ STEP 1: GET challenge
// const { data: challenge } = await axios.get(challengeUrl);
// const { transaction } = challenge;
// console.log("✅ Got challenge XDR:", transaction.slice(0, 60) + "...");

