import { Pool } from "pg";

// Conexões reaproveitadas entre as requisições
const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5000,
});

// Sem este listener, a queda de uma conexão ociosa derrubaria o servidor
pool.on("error", (erro) => console.error("Conexão com o banco caiu:", erro));

export default pool;
