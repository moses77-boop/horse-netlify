// Splits JSON text into small pieces, so keys, strings, numbers and so on can be coloured.
// Joining every piece's text back together gives exactly the original text.
const TOKEN_PATTERN =
  /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g

export function tokenizeJson(text) {
  const tokens = []
  let lastIndex = 0

  for (const match of text.matchAll(TOKEN_PATTERN)) {
    const [whole, quoted, colon] = match

    // Anything between the previous match and this one (brackets, commas, spaces)
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', text: text.slice(lastIndex, match.index) })
    }

    if (quoted && colon) {
      tokens.push({ type: 'key', text: quoted })
      tokens.push({ type: 'plain', text: colon })
    } else if (quoted) {
      tokens.push({ type: 'string', text: quoted })
    } else if (whole === 'true' || whole === 'false' || whole === 'null') {
      tokens.push({ type: 'literal', text: whole })
    } else {
      tokens.push({ type: 'number', text: whole })
    }

    lastIndex = match.index + whole.length
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'plain', text: text.slice(lastIndex) })
  }

  return tokens
}
