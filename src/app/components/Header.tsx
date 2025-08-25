"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
export function LandingHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-foreground text-background backdrop-blur-xs border-b">
      <Link href="/" className="flex items-center gap-2">
        <div className="p-2 bg-blue-100 rounded-2xl shadow-md">
            <UploadCloud className="h-6 w-6 text-blue-600" />
          </div>

        <span className="text-xl font-bold">HelloThinks</span>
      </Link>
      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-full font-medium text-sm transition-all duration-300 hover:bg-blue-600 hover:text-white shadow-xs">
              Login
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
        <SignedIn>
          <div className="flex items-center space-x-4">
            <Button size="sm" asChild className="group animate-bounce-hover">
              <Link href="/upload" className="flex items-center">
                upload now
              </Link>
            </Button>
          </div>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </header>
  );
}
