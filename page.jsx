export default function ResumeEN() {
  return (
    <main className="max-w-3xl mx-auto p-10 bg-white text-black">
      <h1 className="text-3xl font-bold mb-2">Mohammad Rezaei</h1>
      <p className="mb-6">Computer Engineer</p>

      <section className="mb-6">
        <h2 className="font-semibold text-xl mb-2">Skills</h2>
        <ul className="list-disc pl-5">
          <li>ICDL & Microsoft Office (Word, Excel, PowerPoint)</li>
          <li>Computer networks & Internet</li>
          <li>Operating Systems</li>
          <li>Software installation & troubleshooting</li>
          <li>Warehouse & Inventory management</li>
          <li>Administrative support & assistant accounting</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-semibold text-xl mb-2">Education</h2>
        <p>High School Diploma in Computer Science – Software & Networking</p>
      </section>

      <button
        onClick={() => window.print()}
        className="mt-6 px-4 py-2 border rounded"
      >
        Print Resume
      </button>
    </main>
  )
}
