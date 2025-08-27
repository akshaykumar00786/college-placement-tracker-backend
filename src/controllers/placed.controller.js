import PlacedStudent from '../models/PlacedStudent.js';

const prependBaseUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http')) return url; // already full URL
  return `${process.env.PUBLIC_BASE_URL}/${url}`;
};

export const listPlaced = async (req, res) => {
  try {
    const list = await PlacedStudent.find().sort({ createdAt: -1 });

    // prepend base URL for local uploads
    const result = list.map((item) => ({
      ...item._doc,
      photoURL: prependBaseUrl(item.photoURL),
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch placed students', error: err.message });
  }
};

// Get a single placed student
export const getPlacedStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await PlacedStudent.findById(id);
    if (!student) return res.status(404).json({ message: 'Placed student not found' });

    res.json({
      ...student._doc,
      photoURL: prependBaseUrl(student.photoURL),
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch placed student', error: err.message });
  }
};

export const addPlaced = async (req, res) => {
  try {
    const { name, branch, company, jobTitle, photoURL } = req.body;
    if (!name || !company) return res.status(400).json({ message: 'Name and Company required' });

    const doc = await PlacedStudent.create({ name, branch, company, jobTitle, photoURL, addedBy: req.user.id });
    res.status(201).json({
      ...doc._doc,
      photoURL: prependBaseUrl(doc.photoURL),
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add placed student', error: err.message });
  }
};

export const deletePlaced = async (req, res) => {
  try {
    const { id } = req.params;
    const ok = await PlacedStudent.findByIdAndDelete(id);
    if (!ok) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete', error: err.message });
  }
};


// import PlacedStudent from '../models/PlacedStudent.js';

// export const listPlaced = async (req, res) => {
//   try {
//     const list = await PlacedStudent.find().sort({ createdAt: -1 });
//     res.json(list);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch placed students', error: err.message });
//   }
// };

// // Get a single placed student
// export const getPlacedStudent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const student = await PlacedStudent.findById(id);
//     if (!student) return res.status(404).json({ message: 'Placed student not found' });

//     res.json(student);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch placed student', error: err.message });
//   }
// };

// export const addPlaced = async (req, res) => {
//   try {
//     const { name, branch, company, jobTitle, photoURL } = req.body;
//     if (!name || !company) return res.status(400).json({ message: 'Name and Company required' });

//     const doc = await PlacedStudent.create({ name, branch, company, jobTitle, photoURL, addedBy: req.user.id });
//     res.status(201).json(doc);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to add placed student', error: err.message });
//   }
// };

// export const deletePlaced = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const ok = await PlacedStudent.findByIdAndDelete(id);
//     if (!ok) return res.status(404).json({ message: 'Record not found' });
//     res.json({ message: 'Deleted' });
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to delete', error: err.message });
//   }
// };


// // import PlacedStudent from '../models/PlacedStudent.js';

// // export const listPlaced = async (req, res) => {
// //   const list = await PlacedStudent.find().sort({ createdAt: -1 });
// //   res.json(list);
// // };

// // export const addPlaced = async (req, res) => {
// //   const { name, branch, company, jobTitle, photoURL } = req.body;
// //   const doc = await PlacedStudent.create({ name, branch, company, jobTitle, photoURL, addedBy: req.user.id });
// //   res.status(201).json(doc);
// // };

// // export const deletePlaced = async (req, res) => {
// //   const { id } = req.params;
// //   const ok = await PlacedStudent.findByIdAndDelete(id);
// //   if (!ok) return res.status(404).json({ message: 'Record not found' });
// //   res.json({ message: 'Deleted' });
// // };
