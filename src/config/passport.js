const passport = require("passport");

const localStrategy = require("../strategies/local.strategy");
const githubStrategy = require("../strategies/github.strategy");

localStrategy(passport);
githubStrategy(passport);

module.exports = passport;