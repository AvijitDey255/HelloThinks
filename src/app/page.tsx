"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";

export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-foreground text-background">
      <div className="max-w-4xl mx-auto text-center px-6">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-2xl shadow-md">
            <UploadCloud className="h-12 w-12 text-blue-600" />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold text-blue-900 leading-tight">
          Upload & Share Your <span className="text-blue-600">Images</span> Seamlessly
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          A simple and secure way to upload, store, and share your images online. 
          Fast, reliable, and built with modern cloud technology.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg shadow-md">
            <Link href="/sign-in">Get Start</Link>
          </Button>
          <Button variant="outline" asChild className="px-6 py-3 rounded-full text-lg text-black">
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </div>

      {/* Decorative Background Blob */}
      <div className="absolute top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-200 opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-purple-200 opacity-30 blur-3xl"></div>
    </section>
  );
}
