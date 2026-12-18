import express from 'express';
import { createCandidatura, retrieveCandidaturasByPlantaoId } from '../persistence/candidaturaPersistence.js';

const router = express.Router();

router.put('/', async (req, res) => {
    try {
        const newCandidatura = await createCandidatura(req.body);
        return res.json(newCandidatura);
    } catch (err) {
        if (err.cause?.code === 'ER_DUP_ENTRY') {
            res.status(400).send('Você já se candidatou a este plantão');
        } else if (err.cause?.code === 'ER_NO_REFERENCED_ROW_2') {
            res.status(400).send('Plantão ou médico não existe');
        } else {
            console.log(err);
            res.status(500).send('Erro ao salvar candidatura');
        }
    }
});

router.get('/', async (req, res) => {
    try {
        const candidaturas = await retrieveCandidaturasByPlantaoId(req.query.plantao_id);
        return res.json(candidaturas);
    } catch (err) {
        console.log(err);
        res.status(500).send('Erro ao buscar candidaturas');
    }
});

export default router;
