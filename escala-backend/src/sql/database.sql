SET NAMES utf8mb4;

DROP DATABASE IF EXISTS escala;

CREATE DATABASE escala;

USE escala;

CREATE TABLE medico
(
    id BINARY(16) NOT NULL,
    nome VARCHAR(256) NOT NULL,
    email VARCHAR(256) NOT NULL,
    telefone VARCHAR(24) NOT NULL,
    crm VARCHAR(24) NOT NULL,
    PRIMARY KEY(id)
);

CREATE TABLE hospital
(
    id BINARY(16) NOT NULL,
    nome VARCHAR(256) NOT NULL,
    endereco VARCHAR(256) NOT NULL,
    latitude DECIMAL(9,6) NOT NULL,
    longitude DECIMAL(9,6) NOT NULL,
    PRIMARY KEY(id)
);

CREATE TABLE plantao
(
    id BINARY(16) NOT NULL,
    hospital_id BINARY(16) NOT NULL,
    especialidade VARCHAR(256) NOT NULL,
    setor VARCHAR(256) NOT NULL,
    data DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    turno VARCHAR(16) NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    urgente BOOLEAN NOT NULL,
    medico_id BINARY(16) NOT NULL,
    assumido_por_id BINARY(16),
    PRIMARY KEY(id),
    FOREIGN KEY(hospital_id)
        REFERENCES hospital(id),
    FOREIGN KEY(medico_id)
        REFERENCES medico(id),
    FOREIGN KEY(assumido_por_id)
        REFERENCES medico(id)
);

CREATE TABLE candidatura
(
    id BINARY(16) NOT NULL,
    plantao_id BINARY(16) NOT NULL,
    medico_id BINARY(16) NOT NULL,
    data_candidatura DATE NOT NULL,
    PRIMARY KEY(id),
    UNIQUE(plantao_id, medico_id),
    FOREIGN KEY(plantao_id)
        REFERENCES plantao(id),
    FOREIGN KEY(medico_id)
        REFERENCES medico(id)
);

INSERT INTO medico(id,nome,email,telefone,crm) VALUES
    (UUID_TO_BIN('3f1c2a10-0b6e-4d3a-9a51-1b2c3d4e5f60'),'Dr. Rafael Nunes','rafael@escala.com','(11) 99999-0001','123456-SP'),
    (UUID_TO_BIN('7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d'),'Dra. Camila Torres','camila@escala.com','(11) 99999-0002','654321-SP');

INSERT INTO hospital(id,nome,endereco,latitude,longitude) VALUES
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000001'),'Hospital Santa Clara','Rua Domingos de Morais, 1200 · Vila Mariana',-23.587400,-46.638800),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000002'),'Hospital São Lucas','Rua Cubatão, 500 · Paraíso',-23.577000,-46.644000),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000003'),'Hospital Infantil Sabará','Av. Angélica, 1987 · Higienópolis',-23.548000,-46.660000),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000004'),'Pronto-Socorro Central','Rua Líbero Badaró, 300 · Centro',-23.544000,-46.638000),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000005'),'Hospital Regional Oeste','Av. dos Autonomistas, 2000 · Osasco',-23.532000,-46.779000),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000006'),'Maternidade Bela Vista','Rua Treze de Maio, 800 · Bela Vista',-23.561000,-46.648000),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000007'),'Hospital das Clínicas','Av. Dr. Enéas de Carvalho Aguiar, 255 · Cerqueira César',-23.557300,-46.669900),
    (UUID_TO_BIN('00000000-0000-4000-8000-000000000008'),'UPA Santana','Rua Voluntários da Pátria, 3000 · Santana',-23.501000,-46.625000);

INSERT INTO plantao(id,hospital_id,especialidade,setor,data,hora_inicio,hora_fim,turno,valor,urgente,medico_id) VALUES
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000001'),'Clínica Médica','Pronto-atendimento adulto','2027-01-09','07:00','19:00','Diurno',1800,TRUE,UUID_TO_BIN('3f1c2a10-0b6e-4d3a-9a51-1b2c3d4e5f60')),
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000002'),'Anestesiologia','Centro cirúrgico','2027-01-10','19:00','07:00','Noturno',2600,FALSE,UUID_TO_BIN('7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d')),
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000003'),'Pediatria','Emergência pediátrica','2027-01-11','07:00','07:00','24h',3900,FALSE,UUID_TO_BIN('3f1c2a10-0b6e-4d3a-9a51-1b2c3d4e5f60')),
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000004'),'Emergência','Sala vermelha','2027-01-12','19:00','07:00','Noturno',2200,TRUE,UUID_TO_BIN('7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d')),
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000005'),'Ortopedia','PS ortopédico','2027-01-14','07:00','19:00','Diurno',2000,FALSE,UUID_TO_BIN('3f1c2a10-0b6e-4d3a-9a51-1b2c3d4e5f60')),
    (UUID_TO_BIN(UUID()),UUID_TO_BIN('00000000-0000-4000-8000-000000000006'),'Ginecologia','Centro obstétrico','2027-01-15','07:00','19:00','Diurno',2400,FALSE,UUID_TO_BIN('7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d'));
