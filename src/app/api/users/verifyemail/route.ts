import { connectDB } from "@/src/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const reqBody = await req.json();
    const { token } = reqBody;
    console.log("Incoming token:", token);

    // debug: check what is actually saved for the latest user
    const latestUser = await User.findOne().sort({ _id: -1 });
    console.log("Latest user in DB:", {
      email: latestUser?.email,
      verifyToken: latestUser?.verifyToken,
      verifyTokenExpiry: latestUser?.verifyTokenExpiry,
      isVerified: latestUser?.isVerified,
    });

    //find use rbased on the token
    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });
    }

    console.log(user);
    user.isVerified = true; // fixed typo (was isVerfied)
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();

    return NextResponse.json({
      message: "email verified",
      success: true,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}