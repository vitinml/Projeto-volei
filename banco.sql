CREATE TABLE IF NOT EXISTS contas (
    id_usuario BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    perfil VARCHAR(30) NOT NULL
);

CREATE TABLE IF NOT EXISTS atletas (
    id_atleta BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    posicao VARCHAR(50) NOT NULL, 
    numero_camisa INT NOT NULL,
    pontos_ataque INT NOT NULL DEFAULT 0,
    erros_ataque INT NOT NULL DEFAULT 0,
    eficiencia_saque VARCHAR(10) DEFAULT '0%',
    localizacao_quadra VARCHAR(50) DEFAULT 'Banco',
    cadastrado_por_id BIGINT NULL,
    CONSTRAINT fk_usuario_cadastro FOREIGN KEY (cadastrado_por_id) REFERENCES contas(id_usuario) ON DELETE SET NULL,
    CONSTRAINT chk_posicao CHECK (posicao IN ('Ponteiro', 'Oposto', 'Central', 'Levantador', 'Líbero'))
);

CREATE TABLE IF NOT EXISTS registros_scout (
    id_registro BIGSERIAL PRIMARY KEY,
    tipo_acao VARCHAR(30) NOT NULL, 
    resultado VARCHAR(20) NOT NULL,  
    quantidade INT NOT NULL DEFAULT 1,
    data_registro TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP, 
    id_atleta BIGINT NOT NULL,
    CONSTRAINT fk_atleta_registro FOREIGN KEY (id_atleta) REFERENCES atletas(id_atleta) ON DELETE CASCADE
);

INSERT INTO contas (nome, email, senha, perfil) VALUES 
('Bernardinho', 'tecnico@volleypro.com', '$2a$10$eImiTxAk4mDREoXU..', 'TREINADOR_PRINCIPAL');

INSERT INTO atletas (id_atleta, nome, posicao, numero_camisa, pontos_ataque, erros_ataque, eficiencia_saque, localizacao_quadra, cadastrado_por_id) VALUES 
(1, 'Douglas Souza', 'Ponteiro', 14, 45, 5, '85%', 'Zona 4', 1),
(2, 'Bruninho', 'Levantador', 1, 2, 1, '90%', 'Zona 1', 1);

INSERT INTO registros_scout (tipo_acao, resultado, quantidade, id_atleta) VALUES 
('ATAQUE', 'PONTO', 1, 1),
('SAQUE', 'ERRO', 1, 2);