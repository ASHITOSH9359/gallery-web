import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './component/Card'

const App = () => {
  const [userdata, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  const GetData = async () => {
    setLoading(true)
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=21`
    )
    setUserData(response.data)
    setLoading(false)
  }

  useEffect(() => {
    GetData()
  }, [index])

  return (
    <div className="bg-gradient-to-br from-slate-900 to-black min-h-screen p-6 text-white">
      
      {/* Cards */}
      <div className="flex flex-wrap gap-6 justify-center">
        {loading
          ? Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="h-48 w-44 rounded-xl bg-slate-800 animate-pulse"
              />
            ))
          : userdata.map((elm, idx) => (
              <Card key={idx} elm={elm} />
            ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          disabled={index === 1}
          className="px-5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 transition-all active:scale-95 disabled:opacity-50"
          onClick={() => index > 1 && setIndex(index - 1)}
        >
          Prev
        </button>

        <span className="px-4 py-2 rounded-full bg-indigo-600 font-bold">
          Page {index}
        </span>

        <button
          className="px-5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 transition-all active:scale-95"
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
