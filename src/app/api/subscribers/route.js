import connectDB from "@/lib/mongodb";
import Subscriber from "@/models/Subscriber";
import { NextResponse } from "next/server";

/* ✅ GET: fetch all subscribers (ADMIN protected) */
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");

    if (!key || key !== process.env.ADMIN_KEY) {
      return NextResponse.json(
        { success: false, message: "Unauthorized ❌" },
        { status: 401 }
      );
    }

    await connectDB();

    const data = await Subscriber.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch subscribers",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

/* ✅ POST: add new subscriber */
export async function POST(req) {
  try {
    await connectDB();

    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return NextResponse.json(
        { success: false, message: "Email already subscribed ✅" },
        { status: 409 }
      );
    }

    await Subscriber.create({ email });

    return NextResponse.json({
      success: true,
      message: "Subscribed successfully ✅",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Subscribe failed ❌", error: error.message },
      { status: 500 }
    );
  }
}
