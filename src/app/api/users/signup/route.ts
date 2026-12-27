
import { connectDB } from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel"
//deal req and res
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import { sendEmail } from "@/src/helpers/mailer"
import { verify } from "crypto"

export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const reqBody = await req.json()
    const { username, email, password } = reqBody;

    console.log(reqBody)

    //check if user already exit
    const user = await User.findOne({ email })

    //without await it will not wait for the promise to resolve and will move to next line of code

    if (user) {
      return NextResponse.json(
        { error: "user already exists" },
        { status: 400 }
      )
    }

    //hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt)

    //create a new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    })

    const savedUser = await newUser.save();

    console.log(savedUser)
//send an verification email
await sendEmail({email,emailType:"VERIFY",userId:savedUser._id})
    return NextResponse.json(
      {
        message: "user created successfully",
        user: savedUser,
        success: true
      },
      { status: 201 }
    )

  }
  catch (err: any) {
    console.error("Signup API Error:", err)

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    )
  }
}
