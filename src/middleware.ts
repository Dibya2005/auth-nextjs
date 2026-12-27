
import { NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const path=request.nextUrl.pathname;
  //check the public path
  const isPublicPath=path==='/login' || path==='/signup' || path=='/verifyemail'

//get the token
    const token = request.cookies.get("token")?.value|| "" //might be there or not be there
    //if the path is public and you get the token so should not visit login
    if(isPublicPath && token){
      return NextResponse.redirect(new URL('/',request.nextUrl))
      


    // const path = request.nextUrl.pathname

    // // If user is not logged in
    // if (!token && path.startsWith("/profile")) {
    //     return NextResponse.redirect(
    //         new URL("/login", request.url)
    //     )
    }
    if (!token && !isPublicPath) {
        return NextResponse.redirect(
            new URL("/login", request.nextUrl)
        )
      }
//     // If user is already logged in
//     if (token && path.startsWith("/login")) {
//         return NextResponse.redirect(
//             new URL("/profile", request.url)
//         )
//     }

//     return NextResponse.next()
// }
    }

export const config = {
    matcher: [
      "/",
        "/profile/:path*",
        "/login",
        "/signup",
        "/verifyemail"
    ]
}

//forgot password  api for this
