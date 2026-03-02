CREATE TABLE cliente (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45),
    telefono VARCHAR(45),
    correo VARCHAR(125)
);

CREATE TABLE cargo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cargo VARCHAR(45)
);

CREATE TABLE autor(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45)
);

CREATE TABLE categoria(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45)
);

CREATE TABLE editorial(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45)
);

CREATE TABLE empleado(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45),
    cargo_id INT
);

CREATE TABLE libro(
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(45),
    precio DECIMAL(10,2),
    anio_publicacion INT,
    autor_id INT,
    categoria_id INT,
    editorial_id INT
);

CREATE TABLE prestamo(
    id INT AUTO_INCREMENT PRIMARY KEY,
    fecha_prestamo DATE,
    fecha_devolucion DATE,
    cliente_id INT,
    empleado_id INT,
    libro_id INT
);


ALTER TABLE empleado
ADD CONSTRAINT fk_empleado_cargo
FOREIGN KEY (cargo_id) REFERENCES cargo(id);


ALTER TABLE libro
ADD CONSTRAINT fk_libro_autor
FOREIGN KEY (autor_id) REFERENCES autor(id),
ADD CONSTRAINT fk_libro_categoria
FOREIGN KEY (categoria_id) REFERENCES categoria(id),
ADD CONSTRAINT fk_libro_editorial
FOREIGN KEY (editorial_id) REFERENCES editorial(id);


ALTER TABLE prestamo
ADD CONSTRAINT fk_prestamo_cliente
FOREIGN KEY (cliente_id) REFERENCES cliente(id),
ADD CONSTRAINT fk_prestamo_empleado
FOREIGN KEY (empleado_id) REFERENCES empleado(id),
ADD CONSTRAINT fk_prestamo_libro
FOREIGN KEY (libro_id) REFERENCES libro(id);