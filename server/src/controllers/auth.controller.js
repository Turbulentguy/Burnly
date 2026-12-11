import { loginUser, registerUser } from "../services/auth.service.js";
import env from "../config/env.js";
import ms from "ms";

async function loginController(req, res) {
    const { email, password } = req.body;
    const { data, token } = await loginUser({ email, password });

    const secure = (env.NODE_ENV === "production") ? true : false;

    res.cookie("accessToken", token, {
        httpOnly: true,
        secure: secure,
        sameSite: "lax",
        maxAge: ms(env.ACCESS_TOKEN_EXPIRES_IN)
    })

    return res.status(200).json({
        "data": data,
    });
}

async function registerController(req, res) {
    const { email, name, password } = req.body;
    const { data } = await registerUser({ email, name, password });

    return res.status(201).json({
        "data": data
    })
}

export { loginController, registerController };