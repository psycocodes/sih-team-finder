import { NextRequest, NextResponse } from "next/server";
import {
  addTeammateToSheet,
  readDataFromSheet,
  transformSheetDataToApp,
} from "@/lib/googleSheets";

// GET - Read all teammates from Google Sheets
export async function GET() {
  try {
    const sheetData = await readDataFromSheet();
    const { teammates } = transformSheetDataToApp(sheetData);

    return NextResponse.json({ success: true, teammates });
  } catch (error) {
    console.error("Error fetching teammates:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch teammates" },
      { status: 500 }
    );
  }
}

// POST - Add new teammate to Google Sheets
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, skills, resumeUrl, portfolioUrl } = body;

    // Validate required fields
    if (!name || !phone || !skills) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Add to Google Sheets
    await addTeammateToSheet({
      name,
      phone,
      skills,
      resumeUrl: resumeUrl || "",
      portfolioUrl: portfolioUrl || "",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error adding teammate:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add teammate" },
      { status: 500 }
    );
  }
}
