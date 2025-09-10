import { NextRequest, NextResponse } from "next/server";
import {
  addTeamToSheet,
  readDataFromSheet,
  transformSheetDataToApp,
} from "@/lib/googleSheets";

// GET - Read all teams from Google Sheets
export async function GET() {
  try {
    const sheetData = await readDataFromSheet();
    const { teams } = transformSheetDataToApp(sheetData);

    return NextResponse.json({ success: true, teams });
  } catch (error) {
    console.error("Error fetching teams:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch teams" },
      { status: 500 }
    );
  }
}

// POST - Add new team to Google Sheets
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { teamName, leadName, phone, psNumber } = body;

    // Validate required fields
    if (!teamName || !leadName || !phone) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Add to Google Sheets
    await addTeamToSheet({
      teamName,
      leadName,
      phone,
      psNumber: psNumber || "",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error adding team:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add team" },
      { status: 500 }
    );
  }
}
