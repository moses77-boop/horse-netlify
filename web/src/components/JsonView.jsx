import { tokenizeJson } from '../utils/jsonTokens.js'

export default function JsonView({ text }) {
  const tokens = tokenizeJson(text)

  return (
    <pre className="json" tabIndex={0} aria-label="JSON response">
      <code>
        {tokens.map((token, index) =>
          token.type === 'plain' ? (
            token.text
          ) : (
            <span key={index} className={`tok-${token.type}`}>
              {token.text}
            </span>
          ),
        )}
      </code>
    </pre>
  )
}
