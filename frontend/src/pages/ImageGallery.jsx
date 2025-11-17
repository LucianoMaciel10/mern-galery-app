import { useEffect, useState } from "react"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function ImageGallery() {
  const [images, setImages] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      const res = await axios.get('http://localhost:4000/api/images')

      setImages(res.data)
    })()
  }, [])

  return (
    <div className="container-fluid px-5 my-4">
      <div 
        className="d-grid row justify-content-center g-4 grid-container"
      >
        {images.map(image => (
          <div
            key={image._id}
            className="col-auto p-3"
          >
            <div
              className="rounded overflow-hidden shadow-sm"
            >
              <img
                onClick={() => navigate(`/images/${image._id}`)}
                src={image.url}
                alt={image.title}
                className="w-100 h-100 card-image"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>


  )
}

export default ImageGallery