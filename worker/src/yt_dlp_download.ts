import { execFile } from "child_process";
import { mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const videoDownload = (VIDEO_URL: string) => {
  execFile(
    "yt-dlp",
    ["-f", "bestvideo[vcodec^=av01+bestaudio[acodec=opus", VIDEO_URL],
    (error, stdout, stderr) => {
      if (error) {
        console.error("Error: ", error);
        return;
      }
      if (stderr) {
        console.error("stderr", stderr);
      }
      console.log("VIDEO DOWNLOAD OUTPUT: ", stdout);
    }
  );
};

const audioDownload = (VIDEO_URL: string) => {
  const file_name = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(file_name);

  const ensureTempDir = () => {
    mkdirSync(path.join(__dirname, ".temp"), { recursive: true });
  };

  ensureTempDir();

  const output_path = path.join(__dirname, ".temp", "%(title)s.%(ext)s");
  execFile(
    "yt-dlp",
    ["-f", "bestaudio", "-x", "-o", output_path, VIDEO_URL],
    (error, stdout, stderr) => {
      if (error) {
        console.error("Error: ", error);
        return;
      }
      if (stderr) {
        console.error("stderr", stderr);
      }
      console.log("AUDIO DOWNLOAD OUTPUT: ", stdout);
    }
  );
};

// videoDownload(
//   "https://www.youtube.com/watch?v=Y_5eTTw6p58&pp=ugUEEgJlbg%3D%3D"
// );

audioDownload("https://youtu.be/yv_41xE-6AU?si=-ebbc5ju7WB-5IwG");
