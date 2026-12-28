export default function ErrorMessage({ title = 'Something went wrong', message }) {
  return (
    <div className="notice" role="alert">
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  )
}
