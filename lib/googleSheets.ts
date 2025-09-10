import { google } from "googleapis";

// Initialize Google Sheets API
const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  },
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_ID;
const SHEET_NAME = "Sheet1"; // Default sheet name

export interface TeamData {
  teamName: string;
  leadName: string;
  phone: string;
  psNumber: string;
}

export interface TeammateData {
  name: string;
  phone: string;
  skills: string;
  resumeUrl: string;
  portfolioUrl: string;
}

export interface SheetRow {
  timestamp: string;
  role: string;
  teamName?: string;
  leadName?: string;
  leadPhone?: string;
  psNumber?: string;
  teammateName?: string;
  teammatePhone?: string;
  skills?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
}

// Add team data to Google Sheets
export async function addTeamToSheet(teamData: TeamData) {
  try {
    const newRow = [
      new Date().toISOString(),
      "I am a Team Lead looking for teammates.",
      teamData.teamName,
      teamData.leadName,
      teamData.phone,
      teamData.psNumber,
      null, // teammate name
      null, // teammate phone
      null, // skills
      null, // resume url
      null, // portfolio url
    ];

    const request = {
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:K`,
      valueInputOption: "RAW",
      requestBody: {
        values: [newRow],
      },
    };

    const response = await sheets.spreadsheets.values.append(request);
    return response.data;
  } catch (error) {
    console.error("Error adding team to sheet:", error);
    throw error;
  }
}

// Add teammate data to Google Sheets
export async function addTeammateToSheet(teammateData: TeammateData) {
  try {
    const newRow = [
      new Date().toISOString(),
      "I am a Teammate looking for a team.",
      null, // team name
      null, // lead name
      null, // lead phone
      null, // ps number
      teammateData.name,
      teammateData.phone,
      teammateData.skills,
      teammateData.resumeUrl,
      teammateData.portfolioUrl,
    ];

    const request = {
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:K`,
      valueInputOption: "RAW",
      requestBody: {
        values: [newRow],
      },
    };

    const response = await sheets.spreadsheets.values.append(request);
    return response.data;
  } catch (error) {
    console.error("Error adding teammate to sheet:", error);
    throw error;
  }
}

// Read all data from Google Sheets
export async function readDataFromSheet(): Promise<SheetRow[]> {
  try {
    const request = {
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:K`,
    };

    const response = await sheets.spreadsheets.values.get(request);
    const rows = response.data.values || [];

    // Skip header row if it exists
    const dataRows = rows.slice(1);

    return dataRows.map((row, index) => ({
      timestamp: row[0] || "",
      role: row[1] || "",
      teamName: row[2] || undefined,
      leadName: row[3] || undefined,
      leadPhone: row[4] || undefined,
      psNumber: row[5] || undefined,
      teammateName: row[6] || undefined,
      teammatePhone: row[7] || undefined,
      skills: row[8] || undefined,
      resumeUrl: row[9] || undefined,
      portfolioUrl: row[10] || undefined,
    }));
  } catch (error) {
    console.error("Error reading data from sheet:", error);
    throw error;
  }
}

// Transform sheet data to app format
export function transformSheetDataToApp(sheetData: SheetRow[]) {
  const teams: Array<{
    id: number;
    teamName: string;
    leadName: string;
    phone: string;
    psNumber?: string;
  }> = [];

  const teammates: Array<{
    id: number;
    name: string;
    phone: string;
    skills: string;
    resumeUrl: string;
    portfolioUrl: string;
  }> = [];

  sheetData.forEach((row, index) => {
    if (
      row.role === "I am a Team Lead looking for teammates." &&
      row.teamName &&
      row.leadName
    ) {
      teams.push({
        id: index + 1000, // Use index + offset to avoid conflicts
        teamName: row.teamName,
        leadName: row.leadName,
        phone: row.leadPhone || "",
        psNumber: row.psNumber,
      });
    } else if (
      row.role === "I am a Teammate looking for a team." &&
      row.teammateName
    ) {
      teammates.push({
        id: index + 1000, // Use index + offset to avoid conflicts
        name: row.teammateName,
        phone: row.teammatePhone || "",
        skills: row.skills || "",
        resumeUrl: row.resumeUrl || "",
        portfolioUrl: row.portfolioUrl || "",
      });
    }
  });

  return { teams, teammates };
}
