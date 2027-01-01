CREATE DATABASE TrainingDB;
GO

USE TrainingDB;
GO


CREATE TABLE Products
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100),
    Price INT,
    Quantity INT
);

INSERT INTO Products (Name, Price, Quantity)
VALUES
('Laptop', 55000, 10),
('Mouse', 800, 20),
('Keyboard', 1500, 15);

SELECT * FROM Products;


CREATE TABLE Orders
(
    OrderId INT PRIMARY KEY IDENTITY(1,1),
--    The two numbers mean:
--- First 1 – Seed: Starting value.
--- Second 1 – Increment: How much to increase for each new row.
    OrderNumber NVARCHAR(20) NOT NULL UNIQUE,
    ProductId INT NOT NULL REFERENCES Products(Id),
    Quantity INT NOT NULL CHECK (Quantity > 0)
);