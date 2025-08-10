// extractIds.js
// Utility to extract Google Drive file/folder IDs from WhatsApp commands

function parseCommand(message) {
    const parts = message.trim().split(/\s+/);
    const command = parts[0].toUpperCase();

    switch (command) {
        case "/MOVE":
            if (parts.length !== 3) throw new Error("Usage: /MOVE <fileId> <folderId>");
            return { command, fileId: parts[1], folderId: parts[2] };

        case "/LIST":
            if (parts.length !== 2) throw new Error("Usage: /LIST <folderId>");
            return { command, folderId: parts[1] };

        case "/SUMMARIZE":
            if (parts.length !== 2) throw new Error("Usage: /SUMMARIZE <fileId>");
            return { command, fileId: parts[1] };

        default:
            throw new Error(`Unknown command: ${command}`);
    }
}

// Example usage
if (require.main === module) {
    const msg = "/MOVE 1nzOo443_gnn_mswKY8Ah5O8MmXznkSb7 1XsBA2vxYroxQpV7_rSfxppV9QuQgIBcO";
    try {
        console.log(parseCommand(msg));
    } catch (err) {
        console.error("Error:", err.message);
    }
}

module.exports = parseCommand;
