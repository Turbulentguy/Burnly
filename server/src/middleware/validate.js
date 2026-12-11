function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            let message = result.error.issues[0].message;
            const errors = result.error.issues.reduce((previous, issue) =>  {
                previous[issue.path[0]] = issue.message;
                return previous
            }, {});

            if (!req.body.email && !req.body.password) {
                message = "กรุณากรอกอีเมลและรหัสผ่าน"
            }

            return res.status(400).json({
                "status": "error",
                message,
                errors
            });
        }

        next();
    };
}

export { validate };