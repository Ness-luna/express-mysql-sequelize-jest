const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connection = require('./database');

const { authenticateJWT } = require('../auth/jwtMiddleware');

//const jwtGuard = authenticateJWT({ issuer: 'tu-sistema', audience: 'tus-usuarios' });

class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT;
        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.static('public'));

        const jwtGuard = authenticateJWT({ issuer: 'tu-sistema', audience: 'tus-usuarios' });
        const PROTECTED_PREFIXES = ['/api/usuarios'];

        this.app.use((req, res, next) => {

        if (PROTECTED_PREFIXES.some(p => req.path.startsWith(p))) {
            return jwtGuard(req, res, next);
        }
        return next();
        });
    }

    routes() {
        this.app.use('/api/auth', require('../routes/login'));
        this.app.use('/api/usuarios', require('../routes/usuarios'));
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`Server listening on port ${this.port}`);
        });
    }
}

module.exports = Server;
