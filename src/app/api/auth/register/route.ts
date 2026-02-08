import connectDB from "@/lib/db";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDB()
        const { name, email, password,mobile } = await req.json()
        const existUser = await User.findOne({ email })

        if (existUser) {
            return NextResponse.json(
                { message: "Email Already Exist" },
                { status: 400 }
            )
        }
        if (password.length < 6) {
            return NextResponse.json(
                { message: "Password Must Be At Least 6 Charecters" },
                { status: 400 }
            )
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            mobile
        })
        return NextResponse.json(
            { message: "User Registration Successfully", user },
            { status: 200 },

        )
    } catch (error) {
        return NextResponse.json(
            { message: `Registration Failed  ${error}` },
            { status: 500 },

        )
    }
}