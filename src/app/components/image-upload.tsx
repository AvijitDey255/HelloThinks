"use client"


import React, { useState } from 'react'

import { UploadButton } from "@/utils/uploadthing";
import Image from 'next/image';

export default function ImageUpload() {
    const [imageurl, setImageurl] = useState<string>("");
  return (
    <div>
        <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          // Do something with the response
          console.log("Files: ", res);
          alert("Upload Completed");
        }}
        onUploadError={(error: Error) => {
          // Do something with the error.
          alert(`ERROR! ${error.message}`);
        }}
      />
      
    </div>
  )
}
