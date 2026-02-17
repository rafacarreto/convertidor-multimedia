import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile } from "@ffmpeg/util";

export async function convertFile(ffmpeg: FFmpeg, file: File, outputFormat: string): Promise<Blob> {
    const inputName = file.name;
    const outputName = `output.${outputFormat}`;

    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Basic conversion command
    // Expand this logic for specific format requirements
    await ffmpeg.exec(["-i", inputName, outputName]);

    const data = await ffmpeg.readFile(outputName);
    return new Blob([data], { type: `video/${outputFormat}` }); // Adjust mime type dynamically if needed
}

export async function loadFFmpeg(): Promise<FFmpeg> {
    const ffmpeg = new FFmpeg();
    await ffmpeg.load();
    return ffmpeg;
}
