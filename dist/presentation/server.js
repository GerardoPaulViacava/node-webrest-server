"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Server = void 0;
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
class Server {
    app = (0, express_1.default)();
    port;
    publicPath;
    routes;
    constructor(options) {
        const { port, routes, public_path = 'public' } = options;
        this.port = port;
        this.publicPath = public_path;
        this.routes = routes;
    }
    async start() {
        //* middlewares
        this.app.use(express_1.default.json()); // raw
        this.app.use(express_1.default.urlencoded({ extended: true })); // x-www-form-urlencoded
        //* Public Folder
        this.app.use(express_1.default.static(this.publicPath));
        //*Routes
        this.app.use(this.routes);
        //    this.app.use( express.static( 'public') );
        //* SPA
        this.app.get('/*splat', (req, res) => {
            //            console.log(req.url);
            //            res.send('Hola Mundo')
            const indexPath = path_1.default.join(__dirname + `../../../${this.publicPath}/index.html`);
            res.sendFile(indexPath);
            return;
        });
        this.app.listen(this.port, () => {
            console.log(`Server runinig on por ${this.port}`);
        });
    }
}
exports.Server = Server;
//# sourceMappingURL=server.js.map