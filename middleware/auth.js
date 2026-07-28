const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    let token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ message: "Token Missing" });
    }

    if (token.startsWith("Bearer ")) {
        token = token.split(" ")[1];
    }

    try {
        const secret = process.env.JWT_SECRET_KEY || process.env.jwt_secret_key || process.env.JWT_SECRET || "secret_key";
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token", error: error.message });
    }
};

module.exports = auth;
