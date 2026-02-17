"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { cn } from "@/utils/cn"; // Need to create this utility or import from clsx/tailwind-merge directly in component if preferred, but standard is utils/cn

interface DropzoneProps {
    onFilesAdded: (files: File[]) => void;
    className?: string;
}

export default function Dropzone({ onFilesAdded, className }: DropzoneProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length > 0) {
                onFilesAdded(acceptedFiles);
            }
        },
        [onFilesAdded]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            "image/*": [],
            "audio/*": [],
            "video/*": [],
        },
    });

    return (
        <div
            {...getRootProps()}
            className={cn(
                "border-2 border-dashed rounded-xl p-10 cursor-pointer transition-colors flex flex-col items-center justify-center gap-4",
                isDragActive ? "border-blue-500 bg-blue-50/10" : "border-gray-300 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-600",
                className
            )}
        >
            <input {...getInputProps()} />
            <div className="p-4 rounded-full bg-gray-100 dark:bg-gray-800">
                <UploadCloud className="w-10 h-10 text-gray-500 dark:text-gray-400" />
            </div>
            <div className="text-center">
                <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
                    {isDragActive ? "Drop the files here..." : "Drag & drop files here, or click to select"}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Support for Audio, Video and Images
                </p>
            </div>
        </div>
    );
}
