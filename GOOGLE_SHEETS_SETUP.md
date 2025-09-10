# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration for your Team Finder app.

## Prerequisites

1. A Google account
2. Access to Google Cloud Console
3. A Google Sheets document

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

## Step 2: Create Service Account

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account details:
   - Name: `teamfinder-sheets-service`
   - Description: `Service account for Team Finder Google Sheets integration`
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"

## Step 3: Generate Service Account Key

1. Click on the service account you just created
2. Go to the "Keys" tab
3. Click "Add Key" > "Create New Key"
4. Choose "JSON" format and click "Create"
5. Save the JSON file securely - you'll need the `client_email` and `private_key` fields

## Step 4: Create Google Sheet

1. Create a new Google Sheet
2. Set up the header row in row 1 with these columns:
   ```
   A: Timestamp
   B: What is your role?
   C: Team Name
   D: Your Name (Team Lead)
   E: Contact Phone Number
   F: PS Number(SIH25XXX). Enter the XXX
   G: Your Name (Teammate)
   H: Contact Phone Number (Teammate)
   I: Your Basic Skills
   J: Upload your Resume
   K: Link to your Portfolio (URL)
   ```
3. Share the sheet with your service account email (from step 3):
   - Click "Share" button
   - Add the service account email with "Editor" permissions
4. Copy the Google Sheet ID from the URL (the long string between `/d/` and `/edit`)

## Step 5: Configure Environment Variables

1. Copy `.env.example` to `.env.local`
2. Fill in the environment variables:

```bash
# From your service account JSON file
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"

# From your Google Sheet URL
GOOGLE_SHEETS_ID=your-google-sheets-id-here
```

**Important**: Make sure to:

- Replace `\n` in the private key with actual newlines
- Keep the quotes around the private key
- Never commit your `.env.local` file to version control

## Step 6: Test the Integration

1. Start your development server: `npm run dev`
2. Try adding a team or teammate through the app
3. Check your Google Sheet to see if the data appears
4. The app should also display data from existing rows in your sheet

## Sheet Data Format

The integration expects data in this format:

### For Team Leads:

- Column A: Timestamp
- Column B: "I am a Team Lead looking for teammates."
- Column C: Team Name
- Column D: Team Lead Name
- Column E: Phone Number
- Column F: PS Number
- Columns G-K: Empty

### For Teammates:

- Column A: Timestamp
- Column B: "I am a Teammate looking for a team."
- Columns C-F: Empty
- Column G: Name
- Column H: Phone Number
- Column I: Skills
- Column J: Resume URL
- Column K: Portfolio URL

## Troubleshooting

### Common Issues:

1. **"Error loading teams/teammates"**: Check your environment variables and ensure the service account has access to the sheet
2. **"Failed to add team/teammate"**: Verify the sheet ID and column format
3. **Empty data**: Ensure your sheet has the correct header row and data format

### Debug Steps:

1. Check the browser console for error messages
2. Verify the Google Sheet is shared with the service account
3. Ensure the Google Sheets API is enabled in your project
4. Check that environment variables are loaded correctly

## Security Notes

- Never expose your service account credentials in client-side code
- Use environment variables for all sensitive configuration
- Regularly rotate your service account keys
- Consider using Google Cloud IAM for more granular permissions

## API Endpoints

The integration creates these API endpoints:

- `GET /api/teams` - Fetch all teams
- `POST /api/teams` - Add a new team
- `GET /api/teammates` - Fetch all teammates
- `POST /api/teammates` - Add a new teammate

These endpoints automatically sync with your Google Sheet in real-time.
