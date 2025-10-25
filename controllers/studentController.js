import Student from '../models/Student.js';

// GET /api/students?q=search
export const getStudents = async (req, res) => {
  try {
    const { q } = req.query;
    const filter = q ? {
      $or: [
        { name: new RegExp(q, 'i') },
        { course: new RegExp(q, 'i') },
        { batch: new RegExp(q, 'i') }
      ]
    } : {};

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
}

export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    res.json(student);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
}

export const createStudent = async (req, res) => {
  try {
    const { name, email, course, batch, grade, dateOfAdmission } = req.body;
    // check required fields
    if (!name || !email || !course || !batch || !grade) return res.status(400).json({ message: 'Missing fields' });

    // check unique email
    const exists = await Student.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already exists' });

    const student = new Student({ name, email, course, batch, grade, dateOfAdmission });
    await student.save();
    res.status(201).json(student);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
}

export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Student.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
}

export const deleteStudent = async (req, res) => {
  try {
    const removed = await Student.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
}
