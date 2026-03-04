const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

//Get
app.get('/actores', (req, res) => {
  db.query('SELECT * FROM actor LIMIT 10', (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.get('/peliculas', (req, res) => {
  db.query('SELECT title, release_year FROM film LIMIT 10', (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.get('/clientes', (req, res) => {
  db.query('SELECT first_name, last_name, email FROM customer LIMIT 10', (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.get('/ciudades', (req, res) => {
  db.query('SELECT * FROM city LIMIT 10', (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.get('/idiomas', (req, res) => {
  db.query('SELECT * FROM language', (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});


//Post
app.post('/nuevo-actor', (req, res) => {
  const { first_name, last_name } = req.body;
  db.query('INSERT INTO actor (first_name, last_name) VALUES (?, ?)', [first_name, last_name], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Actor creado', id: result.insertId });
  });
});

app.post('/nueva-categoria', (req, res) => {
  const { name } = req.body;
  db.query('INSERT INTO category (name) VALUES (?)', [name], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Categoría agregada');
  });
});

app.post('/buscar-pelicula', (req, res) => {
  const { titulo } = req.body;
  db.query('SELECT * FROM film WHERE title LIKE ?', [`%${titulo}%`], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.post('/nuevo-idioma', (req, res) => {
  const { name } = req.body;
  db.query('INSERT INTO language (name) VALUES (?)', [name], (err) => {
    if (err) return res.status(500).send(err);
    res.send('Idioma registrado');
  });
});

app.post('/clientes-tienda', (req, res) => {
  const { store_id } = req.body;
  db.query('SELECT * FROM customer WHERE store_id = ?', [store_id], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

app.listen(port, () => console.log(`Servidor activo en puerto ${port}`));
