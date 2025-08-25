const express = require("express");

const blog = require("./routes/blog");
const routerproject = require("./routes/project");

const app = express();

const port = 8080;

app.use(express.static("public"))

app.use("/api", routerproject)

// const loggingMiddleware = function (req, res, next) {
//     console.log("Loging Middleware Hit");
//     next();
// }

// app.use(loggingMiddleware);

// const authenticatingMiddleware = function (req, res, next) {
//     console.log("Authentication Middleware Hit");
//     next();
// }

// app.use(authenticatingMiddleware);

// const validationMiddleware = function (req, res, next) {
//     console.log("Validation Middleware Hit");
//     next();
// }

// app.use(validationMiddleware);

app.get('/', (req, res) => {
    res.send("Hello from the example file The application middlewares are working");
})


app.listen(port, () => {
    console.log(`Listening from the http://localhost:${port}`)
})


// app.post('/mypage', (req, res) => {
//     res.sendFile("public/mypage.html", { root: __dirname });
//     console.log("Hello from the post")
// });

app.get('/main', (req, res) => {
    res.sendFile('templates/main.html', { root: __dirname });
    console.log("Hello from the post")
});


app.use("/blog", blog)