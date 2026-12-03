import { rateLimit } from "express-rate-limit";

const authRateLimit = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 10,

    message: {
        status: "error",
        message: "ลองเข้าสู่ระบบผิดหลายครั้ง กรุณารอสักครู่แล้วลองใหม่อีกครั้ง"
    },

    handler: (req, res) => {
        console.log("Rate Limit Triggered!");

        res.status(429).json({
            status: "error",
            message: "ลองเข้าสู่ระบบผิดหลายครั้ง กรุณารอสักครู่แล้วลองใหม่อีกครั้ง"
        })
    },

    statusCode: 429,
    legacyHeaders: false,
    standardHeaders: "draft-8"
});

export default authRateLimit;