let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
]; 

function sanitizeLog(entry, str, disallowedCharacters) {
  const disallowedCharacters = ["e", "E", "o", "r"];

  for (const disallowedCharacters in entry) {
    if (!entry.hasOwn(disallowedCharacters)) {
      return entry.splice("#");
    }
  }
}

function cleanLogs(logs, disallowedCharacters) {
  const disallowedCharacters = ["e", "E", "o", "r"];

  for (const log of logs ) {
	if (log.includes($)) {
return "Sanitizing stopped. Failure Reason: Fatal character occurred."
	} else {
		return "Total Entry Count: X. Sanitized Entry Count: Y. Informational Entry Count: Z. Finished sanitizing logs."
	}
  } 
}
