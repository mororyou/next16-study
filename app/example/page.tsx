

export default function ExamplePage() {
  return (
    <>
    <div>ExamplePage</div>
    <pre>
        {JSON.stringify(process.env, null, 2)}
    </pre>
    </>
  )
}
