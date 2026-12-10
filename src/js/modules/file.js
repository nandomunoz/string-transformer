// Opening a text file in the tool and saving the result as one. Pure helpers:
// the DOM part lives in app.js.

// A textarea holding more than this gets slow to type in on a phone.
export const MAX_FILE_BYTES = 1024 * 1024;

/**
 * Why a file cannot be opened, before reading it: "tooBig", or null when it can.
 * @param {{ size: number }} file
 * @returns {"tooBig" | null}
 */
export const fileProblem = (file) => (file.size > MAX_FILE_BYTES ? "tooBig" : null);

/**
 * A file read as text that holds a NUL or the replacement character was not
 * text (an image, a PDF, a zip): transforming it would only give noise.
 * @param {string} text
 */
export const looksBinary = (text) => /[\0\u{FFFD}]/u.test(text.slice(0, 8192));

/**
 * "1.5 kB", "320 B": the size next to the name of the file.
 * @param {number} bytes
 */
export const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} kB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/**
 * The name the result is saved as: the opened file's name with the transformer
 * in it ("notes.snakeCase.txt"), or a name of our own when no file was opened.
 * @param {string | null} fileName
 * @param {string} transformerId
 */
export const downloadName = (fileName, transformerId) => {
  const safe = (fileName || "").replace(/[\\/:*?"<>|]/g, "").trim();
  if (!safe) return `string-transformer.${transformerId}.txt`;
  const dot = safe.lastIndexOf(".");
  return dot > 0
    ? `${safe.slice(0, dot)}.${transformerId}${safe.slice(dot)}`
    : `${safe}.${transformerId}.txt`;
};
