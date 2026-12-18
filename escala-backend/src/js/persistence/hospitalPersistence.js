import { getPool } from './database.js';
import { CustomError, CustomErrorType } from '../utils/utils.js';

const SELECT_HOSPITAIS =
    `SELECT BIN_TO_UUID(id) as id, nome, endereco, latitude, longitude
            FROM hospital
            ORDER BY nome ASC`;

export async function retrieveHospitais() {
    try {
        const [rows] = await getPool().execute(SELECT_HOSPITAIS);
        return rows;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving hospitais',
            err);
    }
}
