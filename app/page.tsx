export default async function Home() {
  const res = await fetch("http://localhost:3000/api/hello")
  const data = await res.json()

  return (
    <div>
      <h1>Dark Node</h1>
      <p>{data.message}</p>
      <p>{data.time}</p>
    </div>
  )
}