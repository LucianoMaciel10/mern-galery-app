/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function ImageDetail() {
  const [image, setImage] = useState({})

  const navigate = useNavigate()
  const params = useParams()

  useEffect(() => {
    (async () => {
      const res = await axios.get(`http://localhost:4000/api/images/${params.id}`)

      setImage(res.data)
    })()
  }, [])

  const handleDelete = async () => {
    await axios.delete(`http://localhost:4000/api/images/${params.id}`)

    navigate('/')
  }

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow">
            <img
              src={image.url}
              alt={image.title}
              className="card-img-top img-fluid rounded"
              style={{ maxHeight: "500px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h2 className="h5">{image.title}</h2>
              <button 
                onClick={handleDelete}
                className="btn btn-outline-danger mt-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageDetail