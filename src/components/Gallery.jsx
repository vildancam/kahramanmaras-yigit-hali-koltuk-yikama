import React, {useState} from 'react'

export default function Gallery({images=[]}){
  const [open, setOpen] = useState(null)
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((img,i)=> (
          <img key={i} src={img.src} alt={img.title} className="cursor-pointer object-cover h-40 w-full rounded" onClick={()=>setOpen(i)} />
        ))}
      </div>
      {open!==null && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center" onClick={()=>setOpen(null)}>
          <img src={images[open].src} alt="large" className="max-h-[80vh] max-w-[90vw] rounded" />
        </div>
      )}
    </div>
  )
}
