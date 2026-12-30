import CopyButton from './CopyButton.jsx'

export default function EndpointDoc({ path, description }) {
  return (
    <li className="panel endpoint-doc">
      <code>GET {path}</code>
      <p>{description}</p>
      <div className="endpoint-actions">
        <a href={path} target="_blank" rel="noopener noreferrer">
          Open response
        </a>
        <CopyButton text={`${window.location.origin}${path}`} label="Copy URL" />
      </div>
    </li>
  )
}
