import { Schema, model } from 'mongoose'

const ImageSchema = new Schema({
  title: String,
  public_id: String,
  url: {
    type: String,
    require: true
  }
}, {
  timestamps: true,
  versionKey: false
})

export default model('Image', ImageSchema)