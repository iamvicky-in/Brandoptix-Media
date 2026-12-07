import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v"]);

export async function POST(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file uploaded." },
        { status: 400 }
      );
    }

    const originalName = file.name || "upload";
    const ext = path.extname(originalName).toLowerCase();

    if (kind === "video") {
      if (!VIDEO_EXTS.has(ext)) {
        return NextResponse.json(
          { error: "Please upload an MP4, WebM, or MOV video file." },
          { status: 400 }
        );
      }
      if (file.size > 100 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Video file must be under 100 MB." },
          { status: 400 }
        );
      }
    } else {
      if (!IMAGE_EXTS.has(ext)) {
        return NextResponse.json(
          { error: "Please upload a PNG, JPG, WebP, GIF, or SVG image." },
          { status: 400 }
        );
      }
      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Image file must be under 10 MB." },
          { status: 400 }
        );
      }
    }

    const baseName =
      path
        .basename(originalName, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 48) || "asset";

    const folder = kind === "video" ? "videos" : "images";
    const fileName = `${Date.now()}-${baseName}${ext}`;
    const targetDir = path.join(process.cwd(), "data", "uploads", folder);
    await fs.mkdir(targetDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(targetDir, fileName), buffer);

    return NextResponse.json({
      url: `/api/media/${folder}/${fileName}`,
      fileName,
    });
  } catch {
    return NextResponse.json(
      { error: "File upload failed. Please try again." },
      { status: 500 }
    );
  }
}
