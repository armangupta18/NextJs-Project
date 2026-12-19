//S1 First connect datababse
import { connect } from "@/dbConfig/dbConfig";

//S2 Get users
import User from "@/models/userModel";

//S3 To grab request and reponse
import { NextRequest, NextResponse } from "next/server";

//S4 To encrypt password
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken"


connect();

export async function POST(request:NextRequest) {
    try {
        const reqBody = await request.json()
        const { email, password } = reqBody;
        console.log(reqBody);

        // check if usesr exists. This user is coming from database.
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "User does not exist" },
                {status: 400}
            )
        }

        //check if password is correct
        const validPassword = await bcryptjs.compare(password, user.password)
        if (!validPassword) {
            return NextResponse.json({ error: "Invalid password" },
                {status: 400}
            )
        }
        
        // Once u verify that user exist, password is correct then we create token. This token is create by json web token. We encrypt that and it to user via cookies not in user local storage

        //create token data
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }

        // create token
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, {
          expiresIn: "1d",
        });

        // now set this token in users cookies
        const response = NextResponse.json({
            message: "Login successful",
            success: true,
        })
        response.cookies.set("token", token, {
            httpOnly: true,
        })

        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message },
            {status: 500}
        )
    }   
}