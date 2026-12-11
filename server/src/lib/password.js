import bcrypt from "bcrypt";

async function hashPassword(password) {
    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    console.log(passwordHash);

    return passwordHash;
}

async function comparePassword(password, passwordHash) {
    const result = await bcrypt.compare(password, passwordHash);

    return result;
}

export { hashPassword, comparePassword };