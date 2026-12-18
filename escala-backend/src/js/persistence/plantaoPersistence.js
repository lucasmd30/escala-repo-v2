import { getPool } from './database.js';
import { CustomError, CustomErrorType } from '../utils/utils.js';
import { v4 as uuidv4 } from 'uuid';

const INSERT_PLANTAO =
    `INSERT INTO plantao(id,hospital_id,especialidade,setor,data,hora_inicio,hora_fim,turno,valor,urgente,medico_id)
                 VALUES (UUID_TO_BIN(?),UUID_TO_BIN(?),?,?,?,?,?,?,?,?,UUID_TO_BIN(?))`;

const UPDATE_PLANTAO =
    `UPDATE plantao set hospital_id=UUID_TO_BIN(?), especialidade=?, setor=?, data=?, hora_inicio=?, hora_fim=?, turno=?, valor=?, urgente=?, assumido_por_id=UUID_TO_BIN(?)
            WHERE BIN_TO_UUID(id)=?`;

const PLANTAO_COLUMNS =
    `BIN_TO_UUID(plantao.id) as id, BIN_TO_UUID(plantao.hospital_id) as hospital_id,
            hospital.nome as hospital, hospital.endereco, plantao.especialidade, plantao.setor,
            DATE_FORMAT(plantao.data,'%Y-%m-%d') as data,
            TIME_FORMAT(plantao.hora_inicio,'%H:%i') as hora_inicio,
            TIME_FORMAT(plantao.hora_fim,'%H:%i') as hora_fim,
            plantao.turno, plantao.valor, plantao.urgente,
            BIN_TO_UUID(plantao.medico_id) as medico_id, medico.nome as medico_nome,
            BIN_TO_UUID(plantao.assumido_por_id) as assumido_por_id, assumido.nome as assumido_por_nome`;

const PLANTAO_JOINS =
    `FROM plantao
            INNER JOIN hospital
            ON plantao.hospital_id = hospital.id
            INNER JOIN medico
            ON plantao.medico_id = medico.id
            LEFT JOIN medico assumido
            ON plantao.assumido_por_id = assumido.id`;

const SELECT_PLANTOES =
    `SELECT ${PLANTAO_COLUMNS}
            ${PLANTAO_JOINS}`;

const SELECT_PLANTOES_ABERTOS =
    `SELECT ${PLANTAO_COLUMNS},
            ROUND(ST_Distance_Sphere(POINT(hospital.longitude, hospital.latitude), POINT(?, ?)) / 1000, 1) as distancia_km
            ${PLANTAO_JOINS}
            WHERE plantao.assumido_por_id IS NULL
            ORDER BY distancia_km ASC, plantao.data ASC`;

const SELECT_PLANTAO_BY_ID =
    `${SELECT_PLANTOES}
            WHERE plantao.id=UUID_TO_BIN(?)`;

const SELECT_PLANTOES_BY_MEDICO_ID =
    `${SELECT_PLANTOES}
            WHERE plantao.medico_id=UUID_TO_BIN(?)
            ORDER BY plantao.data ASC`;

const SELECT_PLANTOES_BY_ASSUMIDO_POR_ID =
    `${SELECT_PLANTOES}
            WHERE plantao.assumido_por_id=UUID_TO_BIN(?)
            ORDER BY plantao.data ASC`;

export async function createPlantao(plantao) {
    try {
        plantao.id = uuidv4();
        await getPool().execute(INSERT_PLANTAO,
            [
                plantao.id,
                plantao.hospital_id,
                plantao.especialidade,
                plantao.setor,
                plantao.data,
                plantao.hora_inicio,
                plantao.hora_fim,
                plantao.turno,
                plantao.valor,
                plantao.urgente,
                plantao.medico_id
            ]);
        return plantao;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error creating plantao for medico: ' + plantao.medico_id,
            err);
    }
}

export async function updatePlantao(plantao) {
    try {
        await getPool().execute(UPDATE_PLANTAO,
            [
                plantao.hospital_id,
                plantao.especialidade,
                plantao.setor,
                plantao.data,
                plantao.hora_inicio,
                plantao.hora_fim,
                plantao.turno,
                plantao.valor,
                plantao.urgente,
                plantao.assumido_por_id ?? null,
                plantao.id
            ]);
        return plantao;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error updating plantao: ' + plantao.id,
            err);
    }
}

export async function retrievePlantoesAbertos(lat, lng) {
    try {
        const [rows] = await getPool().execute(SELECT_PLANTOES_ABERTOS, [lng ?? null, lat ?? null]);
        return rows;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving plantoes abertos',
            err);
    }
}

export async function retrievePlantaoById(id) {
    try {
        const [rows] = await getPool().execute(SELECT_PLANTAO_BY_ID, [id]);
        return rows[0];
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving plantao by id: ' + id,
            err);
    }
}

export async function retrievePlantoesByMedicoId(medico_id) {
    try {
        const [rows] = await getPool().execute(SELECT_PLANTOES_BY_MEDICO_ID, [medico_id]);
        return rows;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving plantoes by medico id: ' + medico_id,
            err);
    }
}

export async function retrievePlantoesByAssumidoPorId(assumido_por_id) {
    try {
        const [rows] = await getPool().execute(SELECT_PLANTOES_BY_ASSUMIDO_POR_ID, [assumido_por_id]);
        return rows;
    } catch (err) {
        throw new CustomError(CustomErrorType.DatabaseError,
            'Error retrieving plantoes by assumido por id: ' + assumido_por_id,
            err);
    }
}
