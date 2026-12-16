import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, method, customerDetails, items } = body;

    const orderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const huidNumber = `HUID${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      success: true,
      data: {
        orderId,
        transactionId,
        amount,
        currency: "INR",
        method,
        huidNumber,
        status: "created",
        paymentGateway: "Razorpay / UPI Secure Node",
        createdAt: new Date().toISOString(),
        customer: customerDetails,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payment initialization failed" },
      { status: 500 }
    );
  }
}
