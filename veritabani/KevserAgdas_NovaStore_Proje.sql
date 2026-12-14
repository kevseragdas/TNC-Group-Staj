-- =============================================
-- NovaStore E-Ticaret Veri Yönetim Sistemi
-- Hazırlayan: Kevser Ağdaş
-- =============================================

-- BÖLÜM 1.1: Veri Tabanı Oluşturma
USE master;
GO

IF DB_ID('NovaStoreDB') IS NOT NULL
BEGIN
    ALTER DATABASE NovaStoreDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE NovaStoreDB;
END
GO

CREATE DATABASE NovaStoreDB COLLATE Turkish_CI_AS;
GO

USE NovaStoreDB;
GO

-- BÖLÜM 1.2-A: Categories Tablosu
CREATE TABLE Categories (
    CategoryID INT IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
    CategoryName VARCHAR(50) NOT NULL
);
GO

-- BÖLÜM 1.2-C: Customers Tablosu
CREATE TABLE Customers (
    CustomerID INT IDENTITY(1,1) CONSTRAINT PK_Customers PRIMARY KEY,
    FullName VARCHAR(50) NOT NULL,
    City VARCHAR(20),
    Email VARCHAR(100) NOT NULL CONSTRAINT UQ_Customers_Email UNIQUE
);
GO

-- BÖLÜM 1.2-B: Products Tablosu
CREATE TABLE Products (
    ProductID INT IDENTITY(1,1) CONSTRAINT PK_Products PRIMARY KEY,
    ProductName VARCHAR(100) NOT NULL,
    Price DECIMAL(10,2) NOT NULL CONSTRAINT CK_Products_Price CHECK (Price >= 0),
    Stock INT NOT NULL CONSTRAINT DF_Products_Stock DEFAULT 0
        CONSTRAINT CK_Products_Stock CHECK (Stock >= 0),
    CategoryID INT NOT NULL CONSTRAINT FK_Products_Categories
        FOREIGN KEY REFERENCES Categories(CategoryID)
);
GO

-- BÖLÜM 1.2-D: Orders Tablosu
CREATE TABLE Orders (
    OrderID INT IDENTITY(1,1) CONSTRAINT PK_Orders PRIMARY KEY,
    CustomerID INT NOT NULL CONSTRAINT FK_Orders_Customers
        FOREIGN KEY REFERENCES Customers(CustomerID),
    OrderDate DATETIME NOT NULL CONSTRAINT DF_Orders_OrderDate DEFAULT GETDATE(),
    TotalAmount DECIMAL(10,2) NOT NULL CONSTRAINT DF_Orders_TotalAmount DEFAULT 0
);
GO

-- BÖLÜM 1.2-E: OrderDetails Tablosu (Ara Tablo)
CREATE TABLE OrderDetails (
    DetailID INT IDENTITY(1,1) CONSTRAINT PK_OrderDetails PRIMARY KEY,
    OrderID INT NOT NULL CONSTRAINT FK_OrderDetails_Orders
        FOREIGN KEY REFERENCES Orders(OrderID),
    ProductID INT NOT NULL CONSTRAINT FK_OrderDetails_Products
        FOREIGN KEY REFERENCES Products(ProductID),
    Quantity INT NOT NULL CONSTRAINT CK_OrderDetails_Quantity CHECK (Quantity > 0)
);
GO

-- BÖLÜM 2 - Görev 1: Kategori Ekleme
INSERT INTO Categories (CategoryName) VALUES
('Elektronik'),
('Giyim'),
('Kitap'),
('Kozmetik'),
('Ev ve Yaşam');
GO

-- BÖLÜM 2 - Görev 2: Ürün Ekleme
INSERT INTO Products (ProductName, Price, Stock, CategoryID) VALUES
('Kablosuz Kulaklık', 1299.90, 35, 1),
('Akıllı Saat', 3499.00, 12, 1),
('Bluetooth Hoparlör', 899.50, 8, 1),
('Erkek Kot Pantolon', 749.90, 40, 2),
('Kadın Triko Kazak', 529.00, 15, 2),
('Spor Ayakkabı', 1899.00, 22, 2),
('Suç ve Ceza', 89.90, 60, 3),
('Simyacı', 74.50, 18, 3),
('Nemlendirici Krem', 249.90, 5, 4),
('Mat Ruj', 189.00, 30, 4),
('Seramik Kupa Seti', 319.00, 14, 5),
('Pamuk Nevresim Takımı', 1149.00, 25, 5);
GO

-- BÖLÜM 2 - Görev 3: Müşteri Ekleme
INSERT INTO Customers (FullName, City, Email) VALUES
('Ahmet Yılmaz', 'İstanbul', 'ahmet.yilmaz@example.com'),
('Elif Demir', 'Ankara', 'elif.demir@example.com'),
('Mehmet Kaya', 'İzmir', 'mehmet.kaya@example.com'),
('Zeynep Çelik', 'Bursa', 'zeynep.celik@example.com'),
('Can Öztürk', 'Antalya', 'can.ozturk@example.com'),
('Ayşe Şahin', 'Eskişehir', 'ayse.sahin@example.com');
GO

-- BÖLÜM 2 - Görev 4: Sipariş Ekleme
INSERT INTO Orders (CustomerID, OrderDate) VALUES
(1, '2026-09-05 10:15:00'),
(2, '2026-09-18 14:40:00'),
(3, '2026-10-02 09:05:00'),
(1, '2026-10-14 19:20:00'),
(4, '2026-10-27 11:30:00'),
(5, '2026-11-08 16:45:00'),
(2, '2026-11-19 13:10:00'),
(6, '2026-11-30 20:25:00'),
(3, '2026-12-04 08:50:00'),
(1, '2026-12-10 17:35:00');
GO

-- BÖLÜM 2 - Görev 4: Sipariş Detayları Ekleme
INSERT INTO OrderDetails (OrderID, ProductID, Quantity) VALUES
(1, 1, 1),
(1, 7, 2),
(2, 5, 1),
(2, 10, 2),
(3, 2, 1),
(4, 3, 1),
(4, 9, 3),
(4, 8, 1),
(5, 4, 2),
(5, 11, 1),
(6, 6, 1),
(6, 12, 1),
(7, 1, 1),
(8, 9, 2),
(8, 10, 1),
(8, 7, 1),
(9, 2, 1),
(9, 11, 2),
(10, 12, 1),
(10, 6, 1);
GO

-- BÖLÜM 2 - Görev 4: Sipariş Toplam Tutarlarının Hesaplanması
UPDATE o
SET o.TotalAmount = t.Total
FROM Orders o
INNER JOIN (
    SELECT od.OrderID, SUM(od.Quantity * p.Price) AS Total
    FROM OrderDetails od
    INNER JOIN Products p ON p.ProductID = od.ProductID
    GROUP BY od.OrderID
) t ON t.OrderID = o.OrderID;
GO

-- BÖLÜM 3 - Soru 1: Stok miktarı 20'den az olan ürünler (azalan sırada)
SELECT ProductName, Stock
FROM Products
WHERE Stock < 20
ORDER BY Stock DESC;
GO

-- BÖLÜM 3 - Soru 2: Hangi müşteri hangi tarihte sipariş vermiş?
SELECT
    c.FullName AS MusteriAdi,
    c.City AS Sehir,
    o.OrderDate AS SiparisTarihi,
    o.TotalAmount AS ToplamTutar
FROM Customers c
INNER JOIN Orders o ON o.CustomerID = c.CustomerID
ORDER BY o.OrderDate;
GO

-- BÖLÜM 3 - Soru 3: Ahmet Yılmaz'ın aldığı ürünler, fiyatları ve kategorileri
SELECT
    c.FullName AS MusteriAdi,
    p.ProductName AS UrunAdi,
    p.Price AS Fiyat,
    cat.CategoryName AS Kategori,
    o.OrderDate AS SiparisTarihi
FROM Customers c
INNER JOIN Orders o ON o.CustomerID = c.CustomerID
INNER JOIN OrderDetails od ON od.OrderID = o.OrderID
INNER JOIN Products p ON p.ProductID = od.ProductID
INNER JOIN Categories cat ON cat.CategoryID = p.CategoryID
WHERE c.FullName = 'Ahmet Yılmaz'
ORDER BY o.OrderDate;
GO

-- BÖLÜM 3 - Soru 4: Her kategoride kaç ürün var?
SELECT
    cat.CategoryName AS Kategori,
    COUNT(p.ProductID) AS UrunSayisi
FROM Categories cat
LEFT JOIN Products p ON p.CategoryID = cat.CategoryID
GROUP BY cat.CategoryName
ORDER BY UrunSayisi DESC, cat.CategoryName;
GO

-- BÖLÜM 3 - Soru 5: Müşteri bazında toplam ciro (en çoktan en aza)
SELECT
    c.FullName AS MusteriAdi,
    COUNT(o.OrderID) AS SiparisSayisi,
    SUM(o.TotalAmount) AS ToplamCiro
FROM Customers c
INNER JOIN Orders o ON o.CustomerID = c.CustomerID
GROUP BY c.FullName
ORDER BY ToplamCiro DESC;
GO

-- BÖLÜM 3 - Soru 6: Siparişlerin üzerinden kaç gün geçti?
SELECT
    o.OrderID AS SiparisNo,
    c.FullName AS MusteriAdi,
    o.OrderDate AS SiparisTarihi,
    DATEDIFF(DAY, o.OrderDate, GETDATE()) AS GecenGun
FROM Orders o
INNER JOIN Customers c ON c.CustomerID = o.CustomerID
ORDER BY GecenGun;
GO

-- BÖLÜM 4.1: vw_SiparisOzet View'ı
CREATE VIEW vw_SiparisOzet
AS
SELECT
    c.FullName AS MusteriAdi,
    o.OrderDate AS SiparisTarihi,
    p.ProductName AS UrunAdi,
    od.Quantity AS Adet
FROM Customers c
INNER JOIN Orders o ON o.CustomerID = c.CustomerID
INNER JOIN OrderDetails od ON od.OrderID = o.OrderID
INNER JOIN Products p ON p.ProductID = od.ProductID;
GO

SELECT * FROM vw_SiparisOzet ORDER BY SiparisTarihi;
GO

-- BÖLÜM 4.2: Veri Tabanı Yedekleme
BACKUP DATABASE NovaStoreDB
TO DISK = 'C:\Yedek\NovaStoreDB.bak'
WITH FORMAT, INIT, NAME = 'NovaStoreDB Tam Yedek';
GO
