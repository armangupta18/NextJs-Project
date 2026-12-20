// As we need to update and search in database using token we need database connection
import { connect } from "@/dbConfig/dbConfig"
import { NextRequest,NextResponse } from "next/server";
import User from "@/models/userModel"

connect();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json()
        const { token } = reqBody
        console.log(token);
        
        // Find user based on token
        const user = await User.findOne({
            verifyToken: token,
            verifyTokenExpiry: {$gt: Date.now()}
        })

        if (!user) {
            return NextResponse.json({error: "Invalid token"}, {status:400})
        }
        console.log(user);

        // now we have find user therefore update it that user is verified. And Also flash out verifyToekn and verifyTokenExpiry
        user.isVerfied = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;

        await user.save();

        return NextResponse.json({
            messsage: "Email verified successfully",
            success: true
        })

    } catch (error:any) {
        return NextResponse.json({ error: error.message },
            {status: 500})
    }
}