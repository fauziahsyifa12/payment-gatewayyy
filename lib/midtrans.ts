// lib/midtrans.ts
const Midtrans = require("midtrans-client");

// Snap untuk frontend payment
export const snap = new Midtrans.Snap({
  isProduction: false, // sandbox
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.MIDTRANS_CLIENT_KEY!,
});

// CoreApi untuk webhook
export const core = new Midtrans.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
});
