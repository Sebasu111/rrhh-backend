import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import 'dotenv/config';

import employeesRouter from './routes/employees.routes.js';
import projectsRouter from './routes/projects.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (_req, res) => res.json({ ok: true, name: 'RRHH API' }));

app.use('/api/employees', employeesRouter);
app.use('/api/projects', projectsRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
