const mysql = require('mysql2/promise');

async function main() {
  let connection;

  try {
    // 1. Conexión a MySQL (sin base de datos aún)
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '' // coloca tu contraseña si tienes
    });

    console.log("Conectado a MySQL");

    // 2. Crear base de datos
    await connection.query(`CREATE DATABASE IF NOT EXISTS tienda`);
    console.log("Base de datos 'tienda' lista");

    // 3. Usar la base de datos
    await connection.query(`USE tienda`);

    // 4. Crear tabla
    await connection.query(`
      CREATE TABLE IF NOT EXISTS productos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100),
        precio DECIMAL(10,2),
        stock INT
      )
    `);
    console.log("Tabla 'productos' lista");

    // (Opcional) Limpiar tabla para evitar duplicados
    await connection.query(`TRUNCATE TABLE productos`);

    // 5. Insertar productos
    await connection.query(`
      INSERT INTO productos (nombre, precio, stock)
      VALUES 
        ('Laptop', 3500.00, 10),
        ('Mouse', 50.00, 25),
        ('Teclado', 120.00, 0)
    `);
    console.log("Productos insertados");

    // 6. Leer productos
    const [productos] = await connection.query(`SELECT * FROM productos`);
    console.log("Lista de productos:");
    console.table(productos);

    // 7. Actualizar stock (producto con id = 1)
    await connection.query(`
      UPDATE productos 
      SET stock = stock - 2
      WHERE id = 1
    `);
    console.log("Stock actualizado (id = 1)");

    // 8. Eliminar productos con stock 0
    await connection.query(`
      DELETE FROM productos 
      WHERE stock = 0
    `);
    console.log("Productos con stock 0 eliminados");

    // 9. Mostrar estado final
    const [final] = await connection.query(`SELECT * FROM productos`);
    console.log("Estado final:");
    console.table(final);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    // 10. Cerrar conexión
    if (connection) {
      await connection.end();
      console.log("Conexión cerrada");
    }
  }
}

main();