# Aqui você colará toda a criação do banco de dados
CREATE DATABASE empresa;

USE empresa;

CREATE TABLE funcionarios(
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(100) NOT NULL,
cargo VARCHAR(100) NOT NULL,
salario DECIMAL (50) NOT NULL
);