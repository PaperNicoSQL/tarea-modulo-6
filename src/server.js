const path = require("path");
const express = require("express");
const rootDir = require("../utils/path");
const expressHbs = require("express-handlebars");
const mascotasRoutes = require("../routes/mascotas");

const app = express();

// Configuración Handlebars
app.engine(
  "handlebars",
  expressHbs.engine({
    extname: "handlebars",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "..", "views", "layouts"),
    helpers: {
      encodeURIComponent: (str) => encodeURIComponent(str),
    },
  }),
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "..", "views"));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

// Middleware para manejar DELETE requests
app.use((req, res, next) => {
  if (req.body && req.body._method === 'DELETE') {
    req.method = 'DELETE';
  }
  next();
});

app.use((req, res, next) => {
const metodosPermitidos = ["GET", "POST", "DELETE"];
if (!metodosPermitidos.includes(req.method)) {
return res.status(405).render("metodo-no-permitido");
}
next();
});

app.use((req, res, next) => {
const metodosPermitidos = ["GET", "POST", "DELETE"];
if (!metodosPermitidos.includes(req.method)) {
return res.status(405).render("metodo-no-permitido");
}
next();
});

// Rutas
app.use("/", mascotasRoutes);

// 404
app.use((req, res) => {
  res.status(404).render("no-encontrado");
});

app.listen(3000, () => {
  console.log("Servidor escuchando en http://localhost:3000");
});
