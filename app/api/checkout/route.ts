import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { snap } from "@/lib/midtrans";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { serviceId, customer } = body;

    // 1. Ambil service dari DB
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    // 2. Buat order ID
    const orderId = `ORDER-${Date.now()}`;

    // 3. Simpan order ke DB
    const order = await prisma.order.create({
      data: {
        orderId,
        serviceId: service.id,
        amount: service.price,
        status: "PENDING",
      },
    });

    // 4. Buat transaksi Midtrans
    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: order.orderId,
        gross_amount: order.amount,
      },
      customer_details: {
        first_name: customer.name,
        email: customer.email,
        phone: customer.phone,
      },
    });

    // 5. Balik token + redirect_url ke frontend
    return NextResponse.json({
      orderId: order.orderId,
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
