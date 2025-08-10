// test-move-file.js
// Standalone script to move a file between folders in Google Drive

import dotenv from "dotenv";
import { google } from "googleapis";

dotenv.config();

async function moveFile(fileId, newFolderId) {
    const auth = new google.auth.OAuth2(
        process.env.GOOGLE_DRIVE_CLIENT_ID,
        process.env.GOOGLE_DRIVE_CLIENT_SECRET,
        process.env.GOOGLE_DRIVE_REDIRECT_URI
    );

    auth.setCredentials({ refresh_token: process.env.GOOGLE_DRIVE_REFRESH_TOKEN });
    const drive = google.drive({ version: "v3", auth });

    // Get current parents
    const file = await drive.files.get({
        fileId,
        fields: "parents"
    });

    const previousParents = file.data.parents.join(",");

    // Move the file
    await drive.files.update({
        fileId,
        addParents: newFolderId,
        removeParents: previousParents,
        fields: "id, parents"
    });

    console.log(`File ${fileId} moved to folder ${newFolderId}`);
}

// Run if called directly
if (require.main === module) {
    const [fileId, folderId] = process.argv.slice(2);
    if (!fileId || !folderId) {
        console.error("Usage: node test-move-file.js <fileId> <folderId>");
        process.exit(1);
    }
    moveFile(fileId, folderId).catch(console.error);
}

export { moveFile };
