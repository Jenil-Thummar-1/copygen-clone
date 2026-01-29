import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    console.log("✅ Register API hit");

    await connectDB();
    console.log("✅ DB Connected");

    const body = await req.json();
    console.log("✅ Body:", body);

    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email & password required" },
        { status: 400 }
      );
    }

    const exists = await User.findOne({ email });
    console.log("✅ Exists check done");

    if (exists) {
      return NextResponse.json(
        { success: false, message: "Email already registered ✅" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("✅ Password hashed");

    await User.create({ name, email, password: hashedPassword });
    console.log("✅ User added in DB");
    console.log("✅ User created");

    return NextResponse.json({
      success: true,
      message: "Account created successfully ✅",
    });
  } catch (error) {
    console.log("❌ REGISTER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Register failed ❌",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
