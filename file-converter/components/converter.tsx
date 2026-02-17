"use client";

import { useState, useEffect, useRef } from "react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL } from "@ffmpeg/util";
import Dropzone from "./dropzone";
import { convertFile } from "@/utils/convert";
import { Loader2 } from "lucide-react";

export default function Converter() {
    const [files, setFiles] = useState<File[]>([]);
    const [ffmpeg, setFfmpeg] = useState<FFmpeg | null>(null);
    const [loaded, setLoaded] = useState(false);
    const [isConverting, setIsConverting] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);
    const [outputFormat, setOutputFormat] = useState<string>("mp4");

    const load = async () => {
        const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";
        const ffmpeg = new FFmpeg();
        ffmpeg.on("log", ({ message }) => {
            setLogs((prev) => [...prev, message]);
            console.log(message);
        });
        // toBlobURL used to bypass CORS issues when loading ffmpeg core
        await ffmpeg.load({
            coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
            wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
        });
        setFfmpeg(ffmpeg);
        setLoaded(true);
    };

    useEffect(() => {
        // Attempt to load ffmpeg on mount
        load();
    }, []);

    const handleFilesAdded = (newFiles: File[]) => {
        setFiles((prev) => [...prev, ...newFiles]);
    };

    const handleConvert = async () => {
        if (!ffmpeg || !loaded) return;
        setIsConverting(true);
        try {
            // Convert all files to the selected format
            for (const file of files) {
                const output = await convertFile(ffmpeg, file, outputFormat);
                // Create download link
                const url = URL.createObjectURL(output);
                const a = document.createElement("a");
                a.href = url;
                a.download = `converted_${file.name.split('.')[0]}.${outputFormat}`;
                a.click();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsConverting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Free Unlimited File Converter
                </h1>
                <p className="text-muted-foreground">
                    Convert your images, audio, and video files freely, without limits and entirely locally.
                </p>
            </div>

            {!loaded ? (
                <div className="flex flex-col items-center justify-center p-10 space-y-4">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    <p>Loading FFmpeg core...</p>
                </div>
            ) : (
                <>
                    <Dropzone onFilesAdded={handleFilesAdded} />

                    {files.length > 0 && (
                        <div className="space-y-4">
                            {files.map((file, i) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                                    <span className="truncate max-w-xs">{file.name}</span>
                                    <span className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                                </div>
                            ))}
                            <div className="flex justify-between items-center bg-secondary/50 p-4 rounded-xl">
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium">Convert to:</span>
                                    <select
                                        value={outputFormat}
                                        onChange={(e) => setOutputFormat(e.target.value)}
                                        className="p-2 rounded border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                                    >
                                        <optgroup label="Video">
                                            <option value="mp4">MP4</option>
                                            <option value="mov">MOV</option>
                                            <option value="mkv">MKV</option>
                                            <option value="avi">AVI</option>
                                        </optgroup>
                                        <optgroup label="Audio">
                                            <option value="mp3">MP3</option>
                                            <option value="wav">WAV</option>
                                            <option value="aac">AAC</option>
                                            <option value="ogg">OGG</option>
                                        </optgroup>
                                        <optgroup label="Image">
                                            <option value="gif">GIF</option>
                                            <option value="webp">WEBP</option>
                                        </optgroup>
                                    </select>
                                </div>
                                <button
                                    onClick={handleConvert}
                                    disabled={isConverting}
                                    className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 disabled:opacity-50 transition-colors"
                                >
                                    {isConverting ? "Converting..." : "Convert All"}
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
