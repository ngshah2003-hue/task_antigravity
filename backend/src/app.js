const express = require("express");
const DBController = require("./db/mongoose");
const path = require("path"); // to show upload folder
const cors = require("cors");
const app = express();
const Util = require("./utils/util");
const morgan = require("./utils/morgan");
const fs = require("fs");
const chalk = require("chalk");


app.use(cors());
app.use(morgan.successHandler);
app.use(morgan.errorHandler);

app.use(
    express.urlencoded({
        extended: false,
        limit: "5gb",
        parameterLimit: 50000,
    }),
); // To parse application/json

app.use(express.json({ limit: "5gb" })); // To parse application/x-www-form-urlencoded
const routesPath = path.join(__dirname, "routes");
fs.readdirSync(routesPath).forEach((file) => {
    if (path.extname(file) === ".js") {
        app.use(require(path.join(routesPath, file)));
    }
});

app.use("/uploads", express.static(path.join(__dirname, "../uploads"))); // to show image
app.use("/static_files", express.static(path.join(__dirname, "../static_files"))); // to show csv files
app.use("/static", express.static(path.join(__dirname, "../static"))); // to show image

app.get("/", (req, res) => {
    res.sendStatus(200);
});
app.get("/robots.txt", function (req, res) {
    res.type("text/plain");
    res.send("User-agent: *\nDisallow: /");
});

// eslint-disable-next-line require-await
DBController.initConnection(async () => {
    const httpServer = require("http").createServer(app);

    httpServer.listen(process.env.PORT || 3000, async function () {
        console.log(`Server is running on ${chalk.cyan.italic.underline(Util.getBaseURL())}`);

    });
});
