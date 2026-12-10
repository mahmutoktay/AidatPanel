/**
 * JSON for embedding inside an inline <script> block.
 * JSON.stringify does not escape "</script>" or HTML-significant characters,
 * so user-controlled strings could break out of the script tag (XSS).
 * Line/paragraph separators (U+2028/U+2029) are escaped too.
 */
const UNSAFE_CHARS = new RegExp("[<>&\\u2028\\u2029]", "g");

function escapeChar(ch) {
  return "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0");
}

export function safeJson(value) {
  const json = JSON.stringify(value === undefined ? null : value);
  return json.replace(UNSAFE_CHARS, escapeChar);
}
