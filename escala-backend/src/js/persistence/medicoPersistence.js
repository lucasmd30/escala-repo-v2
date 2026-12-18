import { getPool } from './database.js';
import { CustomError, CustomErrorType } from '../utils/utils.js';
import { v4 as uuidv4 } from 'uuid';

const INSERT_MEDICO =
    `INSERT INTO medico(id,nome,email,telefone,crm)
                 VALUES (UUID_TO_BIN(?),?,?,?,?)`;

const UPDATE_MEDICO =
    `UPDATE medico set nome=?,telefone=?,crm=?
            WHERE BIN_TO_UUID(id)=?`;

const SELECT_MEDICO_BY_ID =
    `SELECT BIN_TO_UUID(id) as id,nome,email,telefone,crm
            FROM medico
            WHERE id=UUID_TO_BIN(?)`;

const SELECT_MEDICO_BY_EMAIL =
    `SELECT BIN_TO_UUID(id) as id,nome,email,telefone,crm
            FROM medico
            WHERE email=?`;

export async function retrieveMedicoById(id) {
    try {
        const [rows] = await getPool().execute(SELECT_MEDICO_BY_ID, [id]);
        return rows[0];
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving medico by id: ' + id,
            err);
    }
}

export async function retrieveMedicoByEmail(email) {
    try {
        const [rows] = await getPool().execute(SELECT_MEDICO_BY_EMAIL, [email]);
        return rows[0];
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving medico by email: ' + email,
            err);
    }
}

export async function createMedico(medico) {
    if (await retrieveMedicoByEmail(medico.email)) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Medico email already exists: ' + medico.email,
            null);
    }
    try {
        medico.id = uuidv4();
        await getPool().execute(INSERT_MEDICO,
            [
                medico.id,
                medico.nome,
                medico.email,
                medico.telefone,
                medico.crm
            ]);
        return medico;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error creating medico: ' + medico.email,
            err);
    }
}

export async function updateMedico(medico) {
    try {
        await getPool().execute(UPDATE_MEDICO,
            [
                medico.nome,
                medico.telefone,
                medico.crm,
                medico.id
            ]);
        return medico;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error updating medico: ' + medico.id,
            err);
    }
}
