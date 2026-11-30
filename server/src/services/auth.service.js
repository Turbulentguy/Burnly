import { findUserByEmail } from "../repositories/user.repository.js";
import { comparePassword } from "../lib/password.js";
import { signToken } from "../lib/jwt.js";

async function loginUser(data) {
    const user = await findUserByEmail(data.email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await comparePassword(data.password, user.password_hash);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = signToken({
        userId: user.id
    });

    const { password_hash, ...userData } = user;

    return {
        "data": userData,
        "token": token
    };
}

export { loginUser };