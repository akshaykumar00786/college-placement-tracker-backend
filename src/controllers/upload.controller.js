import cloudinary from '../config/cloudinary.js';
import multer from 'multer';
import fs from 'fs';

// Temporary local storage for multer
const upload = multer({ dest: 'uploads/' });

// Upload handler
export const uploadFile = async (req, res, next) => {
  try {
    if (req.file) {
      // Multipart upload (file from device)
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'placement_tracker',
      });
      fs.unlinkSync(req.file.path); // remove temp file
      return res.json({ url: result.secure_url, public_id: result.public_id });
    }

    const { file } = req.body; // Base64 / data URL
    if (!file) return res.status(400).json({ message: 'No file provided' });

    if (!file.startsWith('data:image'))
      return res.status(400).json({ message: 'Only images allowed' });

    const uploadResult = await cloudinary.uploader.upload(file, {
      folder: 'placement_tracker',
    });

    return res.json({ url: uploadResult.secure_url, public_id: uploadResult.public_id });
  } catch (err) {
    next(err);
  }
};

// Middleware to use in routes
export const uploadMiddleware = upload.single('file');


// import fs from 'fs';
// import multer from 'multer';
// import cloudinary from '../config/cloudinary.js';

// const upload = multer({ dest: 'uploads/' }); // temporary local storage

// export const uploadFile = async (req, res, next) => {
//   try {
//     if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: 'placement_tracker',
//     });

//     // remove temp file
//     fs.unlinkSync(req.file.path);

//     res.json({ url: result.secure_url, public_id: result.public_id });
//   } catch (err) {
//     next(err);
//   }
// };

// // ❌ Make sure this is NOT commented out
// export const uploadMiddleware = upload.single('file');


// // import cloudinary from '../config/cloudinary.js';

// // /**
// //  * Upload a base64 image to Cloudinary
// //  */
// // export const uploadFile = async (req, res, next) => {
// //   try {
// //     const { file } = req.body; // Expecting a base64 string
// //     if (!file) return res.status(400).json({ message: 'No file provided' });

// //     // Only allow images
// //     if (!file.startsWith('data:image')) {
// //       return res.status(400).json({ message: 'Only images allowed' });
// //     }

// //     // Upload to Cloudinary in "placement_tracker" folder
// //     const uploadResult = await cloudinary.uploader.upload(file, {
// //       folder: 'placement_tracker',
// //     });

// //     // Return URL and public ID
// //     res.status(200).json({
// //       url: uploadResult.secure_url,
// //       public_id: uploadResult.public_id,
// //     });
// //   } catch (err) {
// //     next(err);
// //   }
// // };

// // // ❌ Make sure this is NOT commented out
// // export const uploadMiddleware = upload.single('file');
// // // import cloudinary from '../config/cloudinary.js';
// // // import multer from 'multer';
// // // import fs from 'fs';

// // // const upload = multer({ dest: 'uploads/' }); // temporary local storage

// // // export const uploadFile = async (req, res, next) => {
// // //   try {
// // //     if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

// // //     const result = await cloudinary.uploader.upload(req.file.path, {
// // //       folder: 'placement_tracker',
// // //     });

// // //     // remove temp file
// // //     fs.unlinkSync(req.file.path);

// // //     res.json({ url: result.secure_url, public_id: result.public_id });
// // //   } catch (err) {
// // //     next(err);
// // //   }
// // // };

// // // // export multer middleware for route
// // // export const uploadMiddleware = upload.single('file');


// // // // import cloudinary from '../config/cloudinary.js';

// // // // export const uploadFile = async (req, res, next) => {
// // // //   try {
// // // //     const { file } = req.body; // expecting data URL or base64 string
// // // //     if (!file) return res.status(400).json({ message: 'No file provided' });

// // // //     // optional: validate base64 length / type
// // // //     if (!file.startsWith('data:image')) return res.status(400).json({ message: 'Only images allowed' });

// // // //     const uploadResult = await cloudinary.uploader.upload(file, { folder: 'placement_tracker' });
// // // //     return res.json({ url: uploadResult.secure_url, public_id: uploadResult.public_id });
// // // //   } catch (err) {
// // // //     next(err);
// // // //   }
// // // // };


// // // // import cloudinary from '../config/cloudinary.js';
// // // // import { Readable } from 'stream';

// // // // export const uploadFile = async (req, res, next) => {
// // // //   try {
// // // //     // expecting base64 file in body or multipart file via multer (we'll support base64 here)
// // // //     // If using multer, file will be in req.file.path or buffer.

// // // //     if (req.file && req.file.path) {
// // // //       // multer-local or file path (if using multer-storage-cloudinary you can skip)
// // // //       const result = await cloudinary.uploader.upload(req.file.path, { folder: 'placement_tracker' });
// // // //       return res.json({ url: result.secure_url, public_id: result.public_id });
// // // //     }

// // // //     const { file } = req.body; // expecting data URL or base64 string
// // // //     if (!file) return res.status(400).json({ message: 'No file provided' });

// // // //     // file might be "data:<mime>;base64,AAAA..."
// // // //     const uploadResult = await cloudinary.uploader.upload(file, { folder: 'placement_tracker' });
// // // //     return res.json({ url: uploadResult.secure_url, public_id: uploadResult.public_id });
// // // //   } catch (err) {
// // // //     next(err);
// // // //   }
// // // // };
