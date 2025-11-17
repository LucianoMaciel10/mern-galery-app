import axios from "axios"
import { useState } from "react"
import { useNavigate } from 'react-router-dom'

function ImageForm() {
  const [file, setFile] = useState()
  const [title, setTitle] = useState('')
  const [percent, setPercent] = useState(0)

  const navigate = useNavigate()

  const handleChange = e => {
    setFile(e.target.files[0])
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', title)

    await axios.post('http://localhost:4000/api/images/upload', formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      onUploadProgress(progressEvent) {
        const { total, loaded } = progressEvent
        const percentLoaded = parseInt((loaded * 100 / total))
        setPercent(percentLoaded)
      }
    })

    navigate('/')
  }

  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-12 col-sm-10 col-md-6 col-lg-4">
          <div className="card">
            <div className="card-body">
              <h3>Upload an Image</h3>
              {
                percent > 0
                  ? <div className="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
                    <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ width: percent }}></div>
                  </div>
                  : <form
                    onSubmit={handleSubmit}
                  >
                    <input
                      onChange={e => setTitle(e.target.value)}
                      required
                      type="text"
                      className="form-control rounded-0 my-3"
                      placeholder="Write a title for your photo"
                    />
                    <input
                      onChange={handleChange}
                      required
                      type="file"
                      className="form-control rounded-0"
                    />
                    <button
                      className="btn btn-success w-100 mt-3"
                    >
                      Upload
                    </button>
                  </form>
              }
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ImageForm