const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/libros', (req, res) => {
    res.json([
        { id: 1, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez' },
        { id: 2, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes' }
    ]);
});

app.listen(port, () => {
    console.log(`API Libros de la Biblioteca corriendo en puerto ${port}`);
});
