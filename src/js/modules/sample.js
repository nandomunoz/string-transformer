// The example of each transformer: an input it accepts and what it gives back.
// Used by the tool (as the placeholders of the two fields) and by the
// generator of the landing pages, so both always show the same example.
import { transformers, strTo } from "../core.js";
import { findOppositeId } from "../data/opposites.js";
import { base64UrlEncode } from "./encoding.js";

export const DEFAULT_SAMPLE = "Hello World";

/**
 * An input the transformer accepts: plain text, or for a decoder that rejects
 * plain text, that text encoded by its opposite.
 * @param {string} id
 * @returns {Promise<string>}
 */
export async function getSample(id) {
  if (id === "jwtDecode") {
    const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = base64UrlEncode(
      JSON.stringify({ sub: "1234567890", name: "Ada Lovelace" })
    );
    return `${header}.${payload}.signature`;
  }

  const oppositeId = findOppositeId(id);
  if (oppositeId && oppositeId !== id) {
    const directTry = await strTo({ mode: id, str: DEFAULT_SAMPLE, transformers });
    if (!directTry.ok) {
      const encoded = await strTo({ mode: oppositeId, str: DEFAULT_SAMPLE, transformers });
      if (encoded.ok) return encoded.value;
    }
  }
  return DEFAULT_SAMPLE;
}

/**
 * The example with its result ("" when the transformer rejects it).
 * @param {string} id
 * @returns {Promise<{ sample: string, output: string }>}
 */
export async function getExample(id) {
  const sample = await getSample(id);
  const result = await strTo({ mode: id, str: sample, transformers });
  return { sample, output: result.ok ? result.value : "" };
}
