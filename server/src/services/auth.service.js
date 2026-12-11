import { findUserByEmail, createUser } from "../repositories/user.repository.js";
import { comparePassword, hashPassword } from "../lib/password.js";
import { signToken } from "../lib/jwt.js";

async function loginUser(data) {
    const user = await findUserByEmail(data.email);

    if (!user) {
        const error = new Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        error.statusCode = 401;
        throw error;
    }

    const isMatch = await comparePassword(data.password, user.password_hash);

    if (!isMatch) {
        const error = new Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        error.statusCode = 401;
        throw error;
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

async function registerUser(data) {
    const user = await findUserByEmail(data.email);

    if (user) {
        const error = new Error("อีเมลนี้ถูกใช้งานแล้ว");
        error.statusCode = 409;
        throw error;
    }

    const password_hash = await hashPassword(data.password);

    const newUser = await createUser({ 
        name: data.name, 
        email: data.email, 
        passwordHash: password_hash
    });

    return {
        data: newUser
    };
}

export { loginUser, registerUser };