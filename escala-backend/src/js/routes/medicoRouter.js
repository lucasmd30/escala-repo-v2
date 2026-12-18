import express from 'express';
import { createMedico, updateMedico, retrieveMedicoByEmail } from '../persistence/medicoPersistence.js';

const router = express.Router();

router.put('/', async (req, res) => {
    try {
        if (req.body.id) {
            const updatedMedico = await updateMedico(req.body);
            return res.json(updatedMedico);
        } else {
            const newMedico = await createMedico(req.body);
            return res.json(newMedico);
        }
    } catch (err) {
        console.log(err);
        res.status(500).send('Erro ao salvar médico');
    }
});

router.get('/', async (req, res) => {
    try {
        const medico = await retrieveMedicoByEmail(req.query.email);
        if (medico) {
            return res.json(medico);
        } else {
            res.status(404).send('Médico não existe');
        }
    } catch (err) {
        console.log(err);
        res.status(500).send('Erro ao buscar médico');
    }
});

export default router;
