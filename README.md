# Sistema de Biblioteca – Docker

## 1. Contexto del proyecto

El proyecto consiste en desarrollar un sistema de gestión de biblioteca mediante dos APIs: REST y GraphQL, utilizando Node.js, Express y MongoDB.

El sistema permite realizar operaciones CRUD (crear, consultar, actualizar y eliminar) de libros. Ambas APIs se conectan a una misma base de datos MongoDB para almacenar y administrar la información.

El proyecto utiliza Docker para crear imágenes y ejecutar cada servicio en contenedores independientes, permitiendo que se comuniquen mediante una red interna.

## 2. Integrantes del equipo 

- Integrante 1: kevin Paul Espinoza Casas
- Integrante 2: Axel Andre Gomez Guerrero
- Integrante 3: Marco Gael Gomez Benavidez

## 3. Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- GraphQL
- Docker Desktop
- Postman

## 4. Estructura del proyecto

```text
biblioteca-docker/
│
├── rest-api/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── graphql-api/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
│
├── mongo/
│   ├── Dockerfile
│   └── init.js
│
└── README.md
```

## 5. Imágenes Docker creadas

| Imagen | Descripción |
|---|---|
| biblioteca-rest | API REST de biblioteca |
| biblioteca-graphql | API GraphQL de biblioteca |
| biblioteca-mongo | MongoDB con datos iniciales |

## 6. Configuración de Docker

Se creó una red Docker llamada `practica-network` para permitir la comunicación entre los contenedores.

También se creó un volumen llamado `mongo-data` para conservar la información de MongoDB.

### Crear la red

```bash
docker network create practica-network
```

### Crear el volumen

```bash
docker volume create mongo-data
```


## 7. Construcción de imágenes

Desde la carpeta principal `biblioteca-docker`, ejecutar:

### API REST

cd rest-api
docker build -t biblioteca-rest .
cd ..

### API GraphQL

cd graphql-api
docker build -t biblioteca-graphql .
cd ..

### MongoDB

cd mongo
docker build -t biblioteca-mongo .
cd ..




## 8. Ejecución de los contenedores

### Crear la red

docker network create practica-network

### Crear el volumen

docker volume create mongo-data

### MongoDB con datos iniciales

docker run -d --name mongo --network practica-network -p 27017:27017 -v mongo-data:/data/db biblioteca-mongo

### API REST

docker run -d --name biblioteca-rest --network practica-network -p 3000:3000 -e MONGO_URI=mongodb://mongo:27017/biblioteca biblioteca-rest

### API GraphQL

docker run -d --name biblioteca-graphql --network practica-network -p 4001:4000 -e MONGO_URI=mongodb://mongo:27017/biblioteca biblioteca-graphql


## 9. Datos iniciales de MongoDB

Se creó una imagen personalizada llamada `biblioteca-mongo`, basada en MongoDB 7.

Esta imagen incorpora el archivo `init.js` dentro del directorio `/docker-entrypoint-initdb.d/`, donde MongoDB ejecuta automáticamente los scripts de inicialización cuando se crea una base de datos nueva con un directorio de datos vacío.

El archivo crea la base de datos `biblioteca`, la colección `libros` y registra los siguientes libros:

- Don Quijote de la Mancha – Miguel de Cervantes (1605).
- Cien años de soledad – Gabriel García Márquez (1967).
- El principito – Antoine de Saint-Exupéry (1943).

Los datos se conservan mediante un volumen Docker.

El script `init.js` se ejecuta automáticamente únicamente cuando MongoDB inicializa una base de datos nueva con un volumen vacío. Si el volumen ya contiene información, los datos iniciales no se insertan nuevamente.

## 10. Pruebas de las APIs

### API REST

Dirección:

http://localhost:3000

Endpoints:

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/libros | Consultar todos los libros |
| GET | /api/libros/:id | Consultar un libro |
| POST | /api/libros | Registrar un libro |
| PUT | /api/libros/:id | Actualizar un libro |
| DELETE | /api/libros/:id | Eliminar un libro |

### API GraphQL

Dirección:

http://localhost:4001/graphql

Operaciones implementadas:

- Consulta de todos los libros.
- Consulta de un libro por ID.
- Crear un libro.
- Actualizar un libro.
- Eliminar un libro.

Las pruebas se realizaron mediante GraphiQL y Postman.

## 11. Comprobación de contenedores

Para verificar que los contenedores estén funcionando:

```bash
docker ps
```

Para consultar las imágenes:

```bash
docker images
```

Para consultar los volúmenes:

```bash
docker volume ls
```

Para consultar la red:

```bash
docker network ls
```

## 12. Conclusión

Mediante esta práctica se desarrollaron dos APIs para administrar información de una biblioteca utilizando los enfoques REST y GraphQL.

Se implementaron las operaciones CRUD y se conectaron ambas APIs a una base de datos MongoDB.

Además, se utilizaron imágenes, contenedores, redes y volúmenes de Docker para facilitar la ejecución y comunicación de los servicios. Se comprobó el funcionamiento de las APIs mediante pruebas de consulta, registro, actualización y eliminación de libros.