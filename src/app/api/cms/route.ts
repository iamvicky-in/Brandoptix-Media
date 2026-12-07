import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteContent, saveSiteContent } from "@/lib/storage";
import { SiteContent } from "@/lib/types";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as SiteContent;
    if (!body?.settings?.brandName || !body?.hero?.headline) {
      return NextResponse.json(
        { error: "Required content fields are missing." },
        { status: 400 }
      );
    }

    const saved = await saveSiteContent(body);
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/work");
    revalidatePath("/blog");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/sitemap.xml");

    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save website content." },
      { status: 500 }
    );
  }
}
