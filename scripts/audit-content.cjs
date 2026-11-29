const fs = require("node:fs");
const path = require("node:path");
const dir = path.join(__dirname, "..", "content", "quests");
for (const file of fs.readdirSync(dir)) {
  const source = fs.readFileSync(path.join(dir, file), "utf8");
  const re = /explanation:\s*"([^"]*)"/g;
  let match;
  while ((match = re.exec(source))) {
    const text = match[1];
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    if (sentences > 3) console.log(`${file} (${sentences} sentences): ${text}`);
  }
}
