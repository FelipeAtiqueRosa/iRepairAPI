import 'dotenv/config'

import { app } from "./config/expressConfig";

app.listen(3000, () => {
    console.log(`Servidor rodando na porta 3000`);
})