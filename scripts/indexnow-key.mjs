// IndexNow needs a key file served at https://inspectmypc.com/<key>.txt containing the key.
// The key comes from the INDEXNOW_KEY environment variable (set as a GitHub Actions secret);
// without it this script does nothing, so local builds are unaffected.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const key = process.env.INDEXNOW_KEY;
if (key) {
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error("INDEXNOW_KEY must be 8-128 characters: letters, digits or dashes");
  fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", `${key}.txt`), key);
  console.log("indexnow: key file written");
}
