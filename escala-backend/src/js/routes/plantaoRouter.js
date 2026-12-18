import express from 'express';
import {
    createPlantao,
    updatePlantao,
    retrievePlantoesAbertos,
    retrievePlantaoById,
    retrievePlantoesByMedicoId,
    retrievePlantoesByAssumidoPorId
} from '../persistence/plantaoPersistence.js';

const router = express.Router();

router.put('/', async (req, res) => {
    try {
        if (req.body.id) {
            const updatedPlantao = await updatePlantao(req.body);
            return res.json(updatedPlantao);
        } else {
            const newPlantao = await createPlantao(req.body);
            return res.json(newPlantao);
        }
    } catch (err) {
        if (err.cause?.code === 'ER_NO_REFERENCED_ROW_2') {
            res.status(400).send('Médico ou hospital não existe');
        } else {
            console.log(err);
            res.status(500).send('Erro ao salvar plantão');
        }
    }
});

router.get('/', async (req, res) => {
    try {
        if (req.query.id) {
            const plantao = await retrievePlantaoById(req.query.id);
            if (plantao) {
                return res.json(plantao);
            } else {
                return res.status(404).send('Plantão não existe');
            }
        } else if (req.query.medico_id) {
            const plantoes = await retrievePlantoesByMedicoId(req.query.medico_id);
            return res.json(plantoes);
        } else if (req.query.assumido_por_id) {
            const plantoes = await retrievePlantoesByAssumidoPorId(req.query.assumido_por_id);
            return res.json(plantoes);
        } else {
            const plantoes = await retrievePlantoesAbertos(req.query.lat, req.query.lng);
            return res.json(plantoes);
        }
    } catch (err) {
        console.log(err);
        res.status(500).send('Erro ao buscar plantões');
    }
});

export default router;
