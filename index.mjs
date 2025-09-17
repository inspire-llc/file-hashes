// file-hash.js
import fs from "fs";
import path from "path";
import crypto from "crypto";

const targetDir = path.resolve("target");
const outputFile = path.resolve("dist/file-hashes.txt");

// SHA256でファイルのハッシュ値を計算する関数
function getFileHash(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash("sha256");
    const stream = fs.createReadStream(filePath);

    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
    stream.on("error", (err) => reject(err));
  });
}

async function main() {
  let i = 1;
  try {
    const files = await fs.promises.readdir(targetDir);
    const results = [];

    for (const file of files) {
      const filePath = path.join(targetDir, file);
      const stat = await fs.promises.stat(filePath);

      if (stat.isFile()) {
        const hash = await getFileHash(filePath);
        results.push(`[${i}]\nFileName : ${file} \nHash : ${hash}\n`);
      }
      i++;
    }

    // 結果をファイルに書き出す
    await fs.promises.writeFile(outputFile, results.join("\n"), "utf8");

    console.log(`完了: ${outputFile} に書き出しました`);
  } catch (err) {
    console.error("エラー:", err);
  }
}

main();
