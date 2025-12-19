"use client";

import { uploadAsset } from "@/actions/dashboard-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

type Category = {
  id: number;
  name: string;
  createdAt: Date;
};

type CloudinarySignature = {
  signature: string;
  timestamp: number;
  apiKey: string;
};

interface UploadAssetProps {
  categories: Category[];
}

type UploadAssetFormValues = {
  title: string;
  description: string;
  categoryId: string;
  file: File | null;
};

export function UploadAsset({ categories }: UploadAssetProps) {
  const [open, setOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgressStatus, setUploadProgressStatus] = useState(0);

  const [uploadAssetFormValues, setUploadAssetFormValues] =
    useState<UploadAssetFormValues>({
      title: "",
      description: "",
      categoryId: "",
      file: null,
    });

  // ---------------- INPUT HANDLERS ----------------

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setUploadAssetFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] || null;
    setUploadAssetFormValues((prev) => ({
      ...prev,
      file,
    }));
  };

  const handleCategoryChange = (value: string) => {
    setUploadAssetFormValues((prev) => ({
      ...prev,
      categoryId: value,
    }));
  };

  // ---------------- CLOUDINARY SIGNATURE ----------------

  async function getCloudinarySignature(): Promise<CloudinarySignature> {
    const timestamp = Math.round(Date.now() / 1000);

    const response = await fetch("/api/cloudinary/signature", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timestamp }),
    });

    if (!response.ok) {
      throw new Error("Failed to get Cloudinary signature");
    }

    return response.json();
  }

  // ---------------- UPLOAD HANDLER ----------------

  const handleAssetUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!uploadAssetFormValues.file) {
      alert("Please select a file");
      return;
    }

    setIsUploading(true);
    setUploadProgressStatus(0);

    try {
      // 1️⃣ Get signature
      const { signature, timestamp, apiKey } =
        await getCloudinarySignature();

      // 2️⃣ Prepare Cloudinary FormData
      const cloudinaryData = new FormData();
      cloudinaryData.append("file", uploadAssetFormValues.file);
      cloudinaryData.append("api_key", apiKey);
      cloudinaryData.append("timestamp", timestamp.toString());
      cloudinaryData.append("signature", signature);
      cloudinaryData.append("folder", "movie-hub-assets");

      // 3️⃣ Upload to Cloudinary (FIXED PROMISE)
      const cloudinaryResponse = await new Promise<any>(
        (resolve, reject) => {
          const xhr = new XMLHttpRequest();

          xhr.open(
            "POST",
            "https://api.cloudinary.com/v1_1/drfs7g9sn/auto/upload"
          );

          xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
              const progress = Math.round(
                (event.loaded / event.total) * 100
              );
              setUploadProgressStatus(progress);
            }
          };

          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              resolve(JSON.parse(xhr.responseText));
            } else {
              reject(
                new Error(
                  `Upload failed with status ${xhr.status}`
                )
              );
            }
          };

          xhr.onerror = () =>
            reject(new Error("Network error"));

          xhr.send(cloudinaryData); 
        }
      );

      console.log("Cloudinary Response:", cloudinaryResponse);

      // 4️⃣ Send asset data to backend (DB)
      const formData = new FormData(); //FormData for potential file uploads
      formData.append("title", uploadAssetFormValues.title);
      formData.append(
        "description",
        uploadAssetFormValues.description
      );
      formData.append(
        "categoryId",
        uploadAssetFormValues.categoryId
      );
      formData.append(
        "fileUrl",
        cloudinaryResponse.secure_url
      );
      formData.append(
        "thumbnailUrl",
        cloudinaryResponse.secure_url
      );
    const result = await uploadAsset(formData);
    if (result.success) {
      setOpen(false);
        setUploadAssetFormValues({
        title: "",
        description: "",
        categoryId: "",
        file: null,
      });
    }else{
      throw new Error(result.message);
    }
      setIsUploading(false);
      setOpen(false);

    } catch (error) {
      console.error(error);
      setIsUploading(false);
    }finally {
      setIsUploading(false);
      setUploadProgressStatus(0);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-yellow-400 hover:bg-yellow-300">
          Upload Asset
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] bg-yellow-200">
        <DialogHeader>
          <DialogTitle>Upload New Asset</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleAssetUpload}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label>Title</Label>
              <Input
                name="title"
                value={uploadAssetFormValues.title}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label>Description</Label>
              <Input
                name="description"
                value={uploadAssetFormValues.description}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label>Select Category</Label>
              <select
                className="border border-black rounded px-3 py-2"
                value={uploadAssetFormValues.categoryId}
                onChange={(e) =>
                  handleCategoryChange(e.target.value)
                }
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id.toString()}
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <Label>File</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            {isUploading && (
              <p className="text-sm">
                Uploading: {uploadProgressStatus}%
              </p>
            )}
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isUploading}>
              {isUploading ? "Uploading..." : "Upload"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
