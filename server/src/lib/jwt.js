import jwt from "jsonwebtoken";
import env from "../config/env.js";

function signToken(payload) {
    const sign = jwt.sign(
        payload, 
        env.SECRET_KEY, 
        {
            algorithm: env.ALGORITHM, 
            expiresIn: env.ACCESS_TOKEN_EXPIRES_IN
    });

    console.log(sign);

    return sign;
}

function verifyToken(token) {
    const verify = jwt.verify(
        token, 
        env.SECRET_KEY,
        {
            algorithms: [env.ALGORITHM],
    });

    console.log(verify);

    return verify;
}

export { signToken, verifyToken };