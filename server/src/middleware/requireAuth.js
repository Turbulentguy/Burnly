import { verifyToken } from "../lib/jwt.js"
import { findUserById } from "../repositories/user.repository.js" 

async function requireAuth(req, res, next) {
    const jwt = req.cookies.accessToken;

    if (!jwt) {
        return res.status(401).json({
            "status": "error",
            "message": "Unauthorized"
        });
    }

    try {
        const token = verifyToken(jwt);
        req.user = await findUserById(token.userId);

        if (!req.user) {
            return res.status(401).json({
                "status": "error",
                "message": "Unauthorized"
            });
        }

        next();

    } catch (error) {
        return res.status(401).json({
            "status": "error",
            "message": "Unauthorized"
        });
    }
}

export { requireAuth };