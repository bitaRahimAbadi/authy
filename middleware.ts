
import { auth } from "@/auth";
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest, response: NextResponse) {
   const session = await auth();
   const protectedPaths = ['/dashboard', '/dashboard/settings','/dashboard/profile'];
   const isProtectedPath = protectedPaths.some((route) => request.nextUrl.pathname.startsWith(route));

   if(!isProtectedPath && !session){
      const redirectUrl = new URL('/login', request.url);
      return NextResponse.redirect(redirectUrl);
   }

   if(!session && isProtectedPath){
   return NextResponse.redirect(new URL('/login', request.url))
   }

   return NextResponse.next();
}
// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/dashboard/:path*', '/api/dashboard/:path*'],
}