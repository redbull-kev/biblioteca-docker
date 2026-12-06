
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { graphqlHTTP } = require("express-graphql");
const {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull
} = require("graphql");

const app = express();

app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(
  process.env.MONGO_URI || "mongodb://localhost:27017/biblioteca"
)
.then(() => console.log("MongoDB conectado"))
.catch(error => console.log("Error MongoDB:", error));

// Modelo de libro
const Libro = mongoose.model("Libro", new mongoose.Schema({
  titulo: String,
  autor: String,
  anio: Number
}), "libros");

// Tipo GraphQL
const LibroType = new GraphQLObjectType({
  name: "Libro",
  fields: () => ({
    id: { type: GraphQLID, resolve: libro => libro._id.toString() },
    titulo: { type: GraphQLString },
    autor: { type: GraphQLString },
    anio: { type: GraphQLInt }
  })
});

// Consultas
const RootQuery = new GraphQLObjectType({
  name: "Query",
  fields: {
    libros: {
      type: new GraphQLList(LibroType),
      resolve: () => Libro.find()
    },
    libro: {
      type: LibroType,
      args: { id: { type: GraphQLID } },
      resolve: (_, args) => Libro.findById(args.id)
    }
  }
});

// Operaciones para modificar libros
const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    crearLibro: {
      type: LibroType,
      args: {
        titulo: { type: new GraphQLNonNull(GraphQLString) },
        autor: { type: new GraphQLNonNull(GraphQLString) },
        anio: { type: new GraphQLNonNull(GraphQLInt) }
      },
      resolve: (_, args) => Libro.create(args)
    },

    actualizarLibro: {
      type: LibroType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        titulo: { type: GraphQLString },
        autor: { type: GraphQLString },
        anio: { type: GraphQLInt }
      },
      resolve: (_, args) => {
        const { id, ...datos } = args;
        return Libro.findByIdAndUpdate(id, datos, { new: true });
      }
    },

    eliminarLibro: {
      type: GraphQLString,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) }
      },
      resolve: async (_, args) => {
        const libro = await Libro.findByIdAndDelete(args.id);
        return libro ? "Libro eliminado correctamente" : "Libro no encontrado";
      }
    }
  }
});

// Configuración GraphQL
const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
});

app.use("/graphql", graphqlHTTP({
  schema,
  graphiql: true
}));

app.get("/", (req, res) => {
  res.json({ mensaje: "API GraphQL de Biblioteca funcionando" });
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Servidor GraphQL funcionando en puerto ${PORT}`);
});
