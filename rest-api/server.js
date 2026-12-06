const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Conexión a MongoDB
const MONGO_URI =
    process.env.MONGO_URI || "mongodb://localhost:27017/biblioteca";

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB conectado");

        app.listen(PORT, () => {
            console.log(`Servidor REST funcionando en puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error al conectar MongoDB:", error);
    });

// Modelo de Libro
const libroSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    autor: {
        type: String,
        required: true
    },
    anio: {
        type: Number,
        required: true
    }
});

const Libro = mongoose.model("Libro", libroSchema);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API REST de Biblioteca funcionando"
    });
});

// CREATE
app.post("/api/libros", async (req, res) => {
    try {
        const libro = new Libro(req.body);
        const nuevoLibro = await libro.save();

        res.status(201).json(nuevoLibro);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// READ - todos los libros
app.get("/api/libros", async (req, res) => {
    try {
        const libros = await Libro.find();

        res.json(libros);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// READ - un libro
app.get("/api/libros/:id", async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id);

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json(libro);
    } catch (error) {
        res.status(400).json({
            error: "ID inválido"
        });
    }
});

// UPDATE
app.put("/api/libros/:id", async (req, res) => {
    try {
        const libro = await Libro.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json(libro);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// DELETE
app.delete("/api/libros/:id", async (req, res) => {
    try {
        const libro = await Libro.findByIdAndDelete(req.params.id);

        if (!libro) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro eliminado correctamente"
        });
    } catch (error) {
        res.status(400).json({
            error: "ID inválido"
        });
    }
});