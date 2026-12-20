import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Logic part

// We have couple of path for exmple login and signup These are public path, if somebody has the token then he should not be able to access those public paths. 
// There are some path that are protected path, somebody who is not allowed or who is not logged in, he should not be seeing profile.
// S1 -> How we can find out what are the paths  
export function middleware(request: NextRequest) {
    // nextUrl helps us to find whatpath we r at.
    const path = request.nextUrl.pathname
    
    const isPublicPath = path === '/login' || path === '/signup' || path === '/verifyemail'

    // get token using request. If we get token then provide token value else empty value.
    const token = request.cookies.get('token')?.value || ''

    // if path is public and he has token then he is not allowed to access it.
    if (isPublicPath && token) {
        return NextResponse.redirect(new URL('/', request.nextUrl))
    }

    // If url is not public then must login first
    if (!isPublicPath && !token) {
        return NextResponse.redirect(new URL('/login', request.nextUrl))
    }
}

// On what route u have to run middlware
// See "Matching Paths" below to learn more
export const config = {
    matcher: [
        '/',
        '/profile',
        '/login',
        '/signup',
        '/verifyemail'
  ]
};
