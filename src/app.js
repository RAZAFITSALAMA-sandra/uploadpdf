require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const lessonRoutes = require('./routes/lessons');

const app = express();
connectDB();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
}));

app.use(express.json());

app.get('/', (req, res) => res.json({ message: '🎓 API UploadPDF en ligne !' }));
app.use('/api/lessons', lessonRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur le port ${PORT}`));