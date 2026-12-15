-- === db/usuarios.sql ===
-- db/usuarios.sql - quem entra no Delivery
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome varchar(80) NOT NULL,
    email varchar(120) NOT NULL UNIQUE,
    telefone varchar(11),
    senha_hash varchar(100) NOT NULL,
    perfil varchar(10) NOT NULL DEFAULT 'cliente'
        CHECK (perfil IN ('cliente', 'cozinha', 'admin')),
    consentimento_lgpd boolean NOT NULL DEFAULT false,
    criado_em timestamp NOT NULL DEFAULT now()
);


-- === db/schema.sql ===
-- db/schema.sql - as tabelas do Delivery da Dona Ju
-- Pode rodar de novo: apaga as tabelas e cria tudo do zero.
-- Dinheiro sempre em centavos inteiros (1200 = R$ 12,00).
SET client_encoding TO 'UTF8';

DROP TABLE IF EXISTS itens_pedido, pedidos, cupons, produtos, bairros;

-- Os bairros onde a Dona Ju entrega, com a taxa
CREATE TABLE bairros (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome varchar(60) NOT NULL UNIQUE,
    taxa_entrega integer NOT NULL CHECK (taxa_entrega >= 0)
);

-- O cardápio: prato não se apaga, fica ativo = false
CREATE TABLE produtos (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome varchar(80) NOT NULL UNIQUE,
    descricao text,
    preco_centavos integer NOT NULL CHECK (preco_centavos > 0),
    estoque_dia integer NOT NULL DEFAULT 0 CHECK (estoque_dia >= 0),
    ativo boolean NOT NULL DEFAULT true
);

-- Os cupons de desconto
CREATE TABLE cupons (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo varchar(20) NOT NULL UNIQUE,
    percentual integer NOT NULL CHECK (percentual BETWEEN 1 AND 100),
    apenas_primeira_compra boolean NOT NULL DEFAULT false,
    ativo boolean NOT NULL DEFAULT true
);

-- O pedido: quem, para onde, quanto e em que pé está
CREATE TABLE pedidos (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    cliente varchar(80) NOT NULL,
    telefone varchar(11),
    bairro_id integer NOT NULL REFERENCES bairros (id),
    endereco text,
    forma_pagamento varchar(8) CHECK (forma_pagamento IN ('dinheiro', 'pix')),
    cupom_id integer REFERENCES cupons (id),
    subtotal_centavos integer NOT NULL CHECK (subtotal_centavos >= 0),
    desconto_centavos integer NOT NULL DEFAULT 0 CHECK (desconto_centavos >= 0),
    taxa_entrega_centavos integer NOT NULL CHECK (taxa_entrega_centavos >= 0),
    total_centavos integer NOT NULL CHECK (total_centavos >= 0),
    status varchar(20) NOT NULL DEFAULT 'recebido'
        CHECK (status IN ('recebido', 'em preparo', 'saiu para entrega', 'entregue', 'cancelado')),
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Cada prato dentro do pedido, com o preço do dia
CREATE TABLE itens_pedido (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    pedido_id integer NOT NULL REFERENCES pedidos (id) ON DELETE CASCADE,
    produto_id integer NOT NULL REFERENCES produtos (id),
    quantidade integer NOT NULL CHECK (quantidade > 0),
    preco_unitario_centavos integer NOT NULL CHECK (preco_unitario_centavos > 0)
);

-- === db/supabase.sql ===
-- db/supabase.sql - as tabelas que a API usa hoje, no Supabase
-- Rodar no SQL Editor do Supabase (botão Run). Pode rodar de novo: apaga e cria do zero.
-- Dinheiro sempre em centavos inteiros (4600 = R$ 46,00).
DROP TABLE IF EXISTS pedidos, usuarios;

CREATE TABLE usuarios (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(80) NOT NULL,
  email varchar(120) UNIQUE,
  telefone varchar(11),
  senha_hash varchar(100),
  perfil varchar(10) NOT NULL DEFAULT 'cliente' CHECK (perfil IN ('cliente', 'cozinha', 'admin')),
  consentimento jsonb,
  criado_em timestamptz NOT NULL DEFAULT now(),
  removido_em timestamptz
);

CREATE TABLE pedidos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id integer NOT NULL REFERENCES usuarios (id),
  cliente varchar(80) NOT NULL,
  bairro varchar(40) NOT NULL,
  hora integer NOT NULL CHECK (hora BETWEEN 0 AND 23),
  itens jsonb NOT NULL,
  total_centavos integer NOT NULL CHECK (total_centavos >= 0),
  status varchar(20) NOT NULL DEFAULT 'recebido' CHECK (status IN ('recebido', 'em preparo', 'saiu para entrega', 'entregue', 'cancelado')),
  criado_em timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;


-- === db/seed.sql ===
