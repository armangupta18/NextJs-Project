import { NextRequest } from "next/server";
import jwt from "jsonwebtoken"

export const getDataFromToken = async (request: NextRequest) => {
     try {
       const token = (await request.cookies.get("token")?.value) || "";
       // decodedToken.id; will show error because decodedtToken does not know datatype of what we are extracting. To resolve -> mention :any
       const decodedToken: any = jwt.verify(token, process.env.TOKEN_SECRET!);
       return decodedToken.id;
     } catch (error:any) {
        throw new Error(error.message)
     }
}