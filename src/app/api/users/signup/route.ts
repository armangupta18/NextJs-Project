//S1 First connect datababse 
import { connect } from "@/dbConfig/dbConfig"

//S2 Get users
import User from "@/models/userModel"

//S3 To grab request and reponse
import { NextRequest, NextResponse } from "next/server"

//S4 To encrypt password
import bcryptjs from "bcryptjs"
import { sendEmail } from "@/helpers/mailer"

connect()

//S5 To handle post request
export async function POST(request: NextRequest) {
    try {
      // S7
      const reqBody = await request.json();
      const { username, email, password } = reqBody;

      // check if user already exits
      const user = await User.findOne({ email });
      if (user) {
        return NextResponse.json(
          { error: "User already exists" },
          { status: 400 },
        );
      }

      //hash password
      const salt = await bcryptjs.genSalt(10);
      const hashedPassword = await bcryptjs.hash(password, salt);

      //creating new user, Creates a new Mongoose document.
      const newUser = new User({
        username,
        email,
        password: hashedPassword,
      });

      //save user in database, Saves the document in MongoDB., .save() returns a Promise, so use await.
      const savedUser = await newUser.save();
      console.log(savedUser);


      //send verification email
      await sendEmail({
        email, emailType: "VERIFY",
        userId: savedUser._id
      })

      // Sending response
      return NextResponse.json({
        message: "User created successfully",
        success: true,
        savedUser,
      });
    } catch (error: any) {
        // S6 handling error
        return NextResponse.json({
            error: error.message},
            {status:500},
        )
    }
}