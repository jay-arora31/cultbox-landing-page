# Google Apps Script Setup for Contact Form

## Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Add headers in the first row: `Timestamp | Email | Message`

## Step 2: Create Google Apps Script
1. In your Google Sheet, go to **Extensions > Apps Script**
2. Replace the default code with the following:

```javascript
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Add the data to the sheet
    sheet.appendRow([
      data.timestamp,
      data.email,
      data.message
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: "Data saved successfully" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("Contact Form API is running")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

## Step 3: Deploy as Web App
1. Click **Deploy > New deployment**
2. Choose **Web app** as the type
3. Set **Execute as**: `Me`
4. Set **Who has access**: `Anyone`
5. Click **Deploy**
6. Copy the **Web app URL** that's generated

## Step 4: Configure Environment Variables
1. Create a `.env.local` file in your project root
2. Add the following:

```env
GOOGLE_APPS_SCRIPT_URL=your_web_app_url_here
```

Replace `your_web_app_url_here` with the URL you copied from Step 3.

## Step 5: Test the Setup
1. Start your development server: `npm run dev`
2. Go to your contact form and submit a test message
3. Check your Google Sheet to see if the data was saved

## Security Notes
- The web app is set to "Anyone" access, which means it can be called from anywhere
- In production, you might want to add additional security measures
- Consider adding rate limiting or authentication if needed

## Troubleshooting
- If you get CORS errors, make sure the Apps Script is deployed as a web app
- If data isn't saving, check the Apps Script logs in the Apps Script editor
- Make sure your Google Sheet has the correct headers in the first row 