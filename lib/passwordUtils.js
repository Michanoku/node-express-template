import bcrypt from "bcryptjs";

// Verify password
function validPassword(password, hash) {
  return bcrypt.compareSync(password, hash);
}

// Generate hash
function genPassword(password) {
  const saltRounds = 10;
  const hash = bcrypt.hashSync(password, saltRounds);

  return {
    hash,
  };
}

export { validPassword, genPassword };
