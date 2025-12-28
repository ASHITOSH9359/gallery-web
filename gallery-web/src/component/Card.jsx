import React from 'react'

const Card = ({ elm }) => {
  return (
    <a
      href={elm.url}
      target="_blank"
      rel="noreferrer"
      className="group"
    >
      <div className="h-40 w-44 overflow-hidden rounded-xl shadow-lg bg-slate-800 transform transition-all duration-300 group-hover:scale-105">
        <img
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          src={elm.download_url}
          alt={elm.author}
        />
      </div>

      <h2 className="mt-2 text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">
        {elm.author}
      </h2>
    </a>
  )
}

export default Card
