import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_FILE_BYTES, fileProblem, looksBinary, formatSize, downloadName } from "./file.js";

test("a file up to the limit can be opened; a larger one cannot", () => {
  assert.equal(fileProblem({ size: 0 }), null);
  assert.equal(fileProblem({ size: MAX_FILE_BYTES }), null);
  assert.equal(fileProblem({ size: MAX_FILE_BYTES + 1 }), "tooBig");
});

test("text is text, also with accents and emoji; a NUL or a broken character is not", () => {
  assert.equal(looksBinary(""), false);
  assert.equal(looksBinary("Hola, señor 👋\nsecond line"), false);
  assert.equal(looksBinary("PNG" + String.fromCharCode(0) + "data"), true);
  assert.equal(looksBinary("bad " + String.fromCharCode(0xfffd)), true);
});

test("sizes read in B, kB and MB", () => {
  assert.equal(formatSize(320), "320 B");
  assert.equal(formatSize(1536), "1.5 kB");
  assert.equal(formatSize(2 * 1024 * 1024), "2.0 MB");
});

test("the result is saved under the file's name, with the transformer in it", () => {
  assert.equal(downloadName("notes.txt", "snakeCase"), "notes.snakeCase.txt");
  assert.equal(downloadName("archive.tar.gz", "sha256"), "archive.tar.sha256.gz");
  assert.equal(downloadName("README", "upperCase"), "README.upperCase.txt");
  assert.equal(downloadName(".env", "trim"), ".env.trim.txt");
  assert.equal(downloadName(null, "camelCase"), "string-transformer.camelCase.txt");
  assert.equal(downloadName("", "camelCase"), "string-transformer.camelCase.txt");
  assert.equal(downloadName("a/b\\c:d.txt", "trim"), "abcd.trim.txt");
});
