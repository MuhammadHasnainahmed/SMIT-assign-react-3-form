import { useState } from "react"

function App() {
  const [form , setForm ] = useState({name:"" , email:"" , phone:""})
  const [show , setShow] = useState([])

  function handleChange(e) {
    setForm({...form , [e.target.name]:e.target.value})
  }
    
  function handleSubmit(e) {
    e.preventDefault()
    setShow([...show , form])
    setForm({name:"" , email:"" , phone:""})
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">React Form</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>

      {/* Show Data */}
      <div className="mt-10 w-full max-w-2xl">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Submitted Data</h3>
        <table className="w-full border border-gray-300 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Email</th>
              <th className="py-2 px-4">Phone</th>
            </tr>
          </thead>
          <tbody>
            {show.map((item, index) => (
              <tr key={index} className="odd:bg-white even:bg-gray-100">
                <td className="py-2 px-4">{item.name}</td>
                <td className="py-2 px-4">{item.email}</td>
                <td className="py-2 px-4">{item.phone}</td>
              </tr> 
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
