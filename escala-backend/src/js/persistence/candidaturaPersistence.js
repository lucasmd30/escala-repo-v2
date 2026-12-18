import { getPool } from './database.js';
import { CustomError, CustomErrorType } from '../utils/utils.js';
import { v4 as uuidv4 } from 'uuid';

const INSERT_CANDIDATURA =
    `INSERT INTO candidatura(id,plantao_id,medico_id,data_candidatura)
                 VALUES (UUID_TO_BIN(?),UUID_TO_BIN(?),UUID_TO_BIN(?),?)`;

const SELECT_CANDIDATURAS_BY_PLANTAO_ID =
    `SELECT BIN_TO_UUID(candidatura.id) as id, BIN_TO_UUID(medico.id) as medico_id,
            medico.nome as medico_nome, medico.crm as medico_crm, medico.telefone as medico_telefone,
            DATE_FORMAT(candidatura.data_candidatura,'%Y-%m-%d') as data_candidatura
            FROM candidatura
            INNER JOIN medico
            ON candidatura.medico_id = medico.id
            WHERE candidatura.plantao_id=UUID_TO_BIN(?)
            ORDER BY candidatura.data_candidatura ASC`;

export async function createCandidatura(candidatura) {
    try {
        candidatura.id = uuidv4();
        await getPool().execute(INSERT_CANDIDATURA,
            [
                candidatura.id,
                candidatura.plantao_id,
                candidatura.medico_id,
                candidatura.data_candidatura
            ]);
        return candidatura;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error creating candidatura for medico: ' + candidatura.medico_id,
            err);
    }
}

export async function retrieveCandidaturasByPlantaoId(plantao_id) {
    try {
        const [rows] = await getPool().execute(SELECT_CANDIDATURAS_BY_PLANTAO_ID, [plantao_id]);
        return rows;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving candidaturas by plantao id: ' + plantao_id,
            err);
    }
}
