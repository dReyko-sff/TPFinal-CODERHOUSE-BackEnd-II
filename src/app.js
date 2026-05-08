const express = require("express");
const app = express();

const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const passport = require("passport");

require("./config/passport");

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.use(express.json());
app.use(cookieParser());

app.use(
    session({
        secret:process.env.SESSION_SECRET,
        resave:false,
        saveUninitialized:false,
        store: MongoStore.create({
            mongoUrl:process.env.MONGO_URI
        })
    })
);

app.use(passport.initialize());

app.use("/api/v1/auth", require("./routes/auth.routes"));
app.use("/api/v1/session", require("./routes/session.routes"));
app.use("/api/v1", require("./routes/user.routes"));

module.exports = app;