const express = require('express');
const router = express.Router();
const Lesson = require('../models/Lesson');
const { upload, cloudinary } = require('../config/cloudinary');

// GET - Récupérer toutes les leçons
router.get('/', async (req, res) => {
  try {
    const { level, subject, semester } = req.query;
    const filter = {};
    if (level) filter.level = level;
    if (subject) filter.subject = new RegExp(subject, 'i');
    if (semester) filter.semester = semester;
    const lessons = await Lesson.find(filter).sort({ createdAt: -1 });
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Uploader une leçon
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { title, subject, level, semester } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Fichier requis' });

    // URL originale de Cloudinary
    const rawUrl = req.file.path;

    // URL publique pour voir le fichier directement
    const publicUrl = rawUrl.replace(
      '/raw/upload/',
      '/raw/upload/fl_attachment/'
    );

    const lesson = new Lesson({
      title,
      subject,
      level,
      semester,
      fileUrl: publicUrl,
      fileType: req.file.mimetype,
      fileName: req.file.originalname,
      publicId: req.file.filename,
    });

    await lesson.save();
    res.status(201).json(lesson);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Supprimer une leçon
router.delete('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: 'Leçon non trouvée' });

    if (lesson.publicId) {
      await cloudinary.uploader.destroy(lesson.publicId, {
        resource_type: 'raw',
      });
    }

    await lesson.deleteOne();
    res.json({ message: 'Leçon supprimée' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;