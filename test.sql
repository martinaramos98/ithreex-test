-- Insertar 5 áreas
INSERT INTO area (id, name, description) VALUES
('63cbbb44-8e18-42a3-adac-99bd2922f1e3', 'Tecnologia', 'Tecnologia y Sistemas'),
('a1b2c3d4-e5f6-4789-a1b2-c3d4e5f67890', 'Recursos Humanos', 'Gestión de personal y talento'),
('b2c3d4e5-f6a7-4890-b2c3-d4e5f6a78901', 'Ventas', 'Departamento comercial y ventas'),
('c3d4e5f6-a7b8-4901-c3d4-e5f6a7b89012', 'Marketing', 'Estrategias de marketing y publicidad'),
('d4e5f6a7-b8c9-4012-d4e5-f6a7b8c90123', 'Finanzas', 'Contabilidad y finanzas corporativas');

-- Insertar 5 empleados
INSERT INTO employee (id, firstName, lastName, birthDate, areaId, phone, hiredAt) VALUES
('0c395098-f340-499b-93cb-ac9df4689908', 'Martin', 'Ramos', '1990-01-01', '63cbbb44-8e18-42a3-adac-99bd2922f1e3', '1111111', '2025-10-31 05:09:03.897'),
('1d4a6109-a451-5aac-a4dc-bd0ae5790a19', 'Sofia', 'Martinez', '1988-05-15', 'a1b2c3d4-e5f6-4789-a1b2-c3d4e5f67890', '2222222', '2024-03-20 08:30:00.000'),
('2e5b720a-b562-6bbd-b5ed-ce1bf6801b2a', 'Lucas', 'Fernandez', '1992-08-22', 'b2c3d4e5-f6a7-4890-b2c3-d4e5f6a78901', '3333333', '2023-07-10 10:15:30.000'),
('3f6c831b-c673-7cce-c6fe-df2cg7912c3b', 'Carolina', 'Lopez', '1995-11-30', 'c3d4e5f6-a7b8-4901-c3d4-e5f6a7b89012', '4444444', '2025-01-05 09:00:00.000'),
('4g7d942c-d784-8ddf-d7gf-eg3dh8a23d4c', 'Diego', 'Gonzalez', '1987-03-12', 'd4e5f6a7-b8c9-4012-d4e5-f6a7b8c90123', '5555555', '2022-11-18 14:45:20.000');
