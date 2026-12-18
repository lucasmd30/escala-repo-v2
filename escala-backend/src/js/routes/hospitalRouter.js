import express from 'express';
import { retrieveHospitais } from '../persistence/hospitalPersistence.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const hospitais = await retrieveHospitais();
        return res.json(hospitais);
    } catch (err) {
        console.log(err);
        res.status(500).send('Erro ao buscar hospitais');
    }
});

export default router;
