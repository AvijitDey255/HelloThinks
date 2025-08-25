"use client";

import React from "react";
import "@uploadthing/react/styles.css";
import ImageUpload from "../components/image-upload";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-20">
      <SignedIn>
        <ImageUpload />
      </SignedIn>
        
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </div>
  );
}
