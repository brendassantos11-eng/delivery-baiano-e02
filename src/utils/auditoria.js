// src/utils/auditoria.js - trilha de auditoria de eventos sensíveis (LGPD / segurança)
import fs from "node:fs/promises";
import path from "node:path";

const ARQUIVO_AUDITORIA = path.resolve("data/auditoria.jsonl");

export async function registrarAuditoria({ acao, usuarioId = null, email = null, detalhes = null }) {
  const evento = {
    em: new Date().toISOString(),
    acao,
    usuarioId,
    email,
    detalhes,
  };

  await fs.mkdir(path.dirname(ARQUIVO_AUDITORIA), { recursive: true });
  await fs.appendFile(ARQUIVO_AUDITORIA, JSON.stringify(evento) + "\n", "utf-8");
}
