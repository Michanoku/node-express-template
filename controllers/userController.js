import passport from "passport";
import { genPassword } from "../lib/passwordUtils.js";
import { isAuth } from "..lib/authMiddleware.js";
import * as db from "../db/userQueries.js";

// TODO TRIM, SANITIZE, VALIDATE

const getLogin = (req, res) => {
  res.render("users/login", { title: "Login" });
};

const postLogin = passport.authenticate("local", {
  failureRedirect: "/login",
  successRedirect: "/index",
});

const getRegister = (req, res) => {
  res.render("users/register", { title: "Register" });
};

const postRegister = async (req, res, next) => {
  const hash = genPassword(req.body.password);

  await db.createUser(req.body.username, hash);
  res.redirect("/login");
};

const getLogout = (req, res, next) => {
    req.logout();
    res.redirect('/index');
};

// Test your auth, remove if no longer needed
const getProtected = async (req, res) => {
    res.send("User authenticated.");
}


export { getLogin, postLogin, getRegister, postRegister, getLogout, getProtected };
