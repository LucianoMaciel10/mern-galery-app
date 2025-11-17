import { Router } from 'express'
import { v2 as cloudinary } from 'cloudinary'
import Image from '../models/image'

const router = Router()

router.post('/api/images/upload', async (req, res) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const uploadedFile = Object.values(req.files)[0];

  try {
    const result = await cloudinary.uploader.upload(uploadedFile.tempFilePath, {
      folder: 'my_images'
    });

    console.log('Uploaded to Cloudinary:', result.secure_url);

    const newImage = new Image({
      url: result.secure_url,
      public_id: result.public_id,
      title: req.body.title
    });

    await newImage.save();
    
    return res.json({
      message: 'Image uploaded and saved successfully',
      image: newImage
    });

  } catch (err) {
    console.error('Cloudinary upload error:', err);
    return res.status(500).json({ error: 'Upload failed' });
  }
});


router.get('/api/images', async (req, res) => {
  const images = await Image.find()
  return res.json(images)
})

router.get('/api/images/:id', async (req, res) => {
  const image = await Image.findById(req.params.id)
  return res.json(image)
})

router.delete('/api/images/:id', async (req, res) => {
  try {
    const deletedImage = await Image.findByIdAndDelete(req.params.id);

    if (!deletedImage) {
      return res.status(404).json({ message: 'Image not found' });
    }

    const cloudinaryResult = await cloudinary.uploader.destroy(deletedImage.public_id);

    res.json({ message: 'Image deleted', cloudinaryResult });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting image', error });
  }
})

export default router