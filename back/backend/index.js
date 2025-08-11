const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// crear pedido
app.post('/api/pedidos', async (req, res) => {
  const { nombre_cliente, email_cliente, productos } = req.body;

  if (!nombre_cliente || !email_cliente || !productos.length) {
    return res.status(400).json({ error: 'Datos incompletos' });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [pedidoResult] = await connection.query(
      'INSERT INTO pedidos (nombre_cliente, email_cliente, total) VALUES (?, ?, ?)',
      [
        nombre_cliente,
        email_cliente,
        productos.reduce((acc, p) => acc + p.precio, 0),
      ]
    );

    const pedidoId = pedidoResult.insertId;

    for (const producto of productos) {
      await connection.query(
        'INSERT INTO detalle_pedidos (pedidos_id, productos_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
        [pedidoId, producto.id, 1, producto.precio]
      );
    }

    await connection.commit();
    res.status(201).json({ mensaje: 'Pedido guardado correctamente' });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: 'Error al guardar el pedido' });
  } finally {
    connection.release();
  }
});

// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
