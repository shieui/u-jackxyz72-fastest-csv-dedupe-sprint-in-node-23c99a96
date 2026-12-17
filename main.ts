// Writes the entry text: a short Node program main.mjs that deduplicates
// CSV rows (header once, exact duplicate data rows removed, first kept).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry = `// main.mjs: fast CSV dedupe — one read, one split, Set, one write.
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"node:fs";
// <id> unknown: argv[2], else first /input/*.in file.
const id=process.argv[2]??readdirSync("/input").find(f=>f.endsWith(".in"))?.slice(0,-3);
let text=readFileSync(\`/input/\${id}.in\`,"utf8");
if(text.includes("\\r"))text=text.replaceAll("\\r\\n","\\n"); // normalize CRLF
const lines=text.split("\\n");
if(lines.at(-1)==="")lines.pop(); // ignore single trailing empty line
const seen=new Set(),out=lines.length?[lines[0]]:[]; // header once, not seeded
for(let i=1;i<lines.length;i++){
  const row=lines[i],n=seen.size;
  seen.add(row); // whole-line; first occurrence and order kept
  if(seen.size!==n)out.push(row); // one Set lookup per row: fast
}
mkdirSync("/output",{recursive:true});
writeFileSync(\`/output/\${id}.out\`,out.length?out.join("\\n")+"\\n":""); // each line ends \\n
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
chmodSync("/output/entry.txt", 0o644);
