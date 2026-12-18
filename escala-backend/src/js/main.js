import express from 'express';
import cors from 'cors';

import medicoRouter from './routes/medicoRouter.js';
import plantaoRouter from './routes/plantaoRouter.js';
import candidaturaRouter from './routes/candidaturaRouter.js';
import hospitalRouter from './routes/hospitalRouter.js';

const app = express();

const port = 5000;

app.use(cors());
app.use(express.json());
app.use('/medico', medicoRouter);
app.use('/plantao', plantaoRouter);
app.use('/candidatura', candidaturaRouter);
app.use('/hospital', hospitalRouter);

app.listen(port, () => { console.log('Listening on port ' + port); });
