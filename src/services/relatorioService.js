// src/services/relatorioService.js
// Os pedidos viram uma planilha CSV
// Quem usa: a rota da admin (GET /relatorios/pedidos.csv) e o script exportarCsv.js
import * as repositorio from "../repositories/pedidoArquivoRepository.js";

// Texto com ;, aspas ou quebra de linha vai entre aspas, e aspas internas dobram
function campo(valor) {
  const texto = String(valor ?? "");
  if (texto.includes(";") || texto.includes('"') || texto.includes("\n")) {
    return `"${texto.replaceAll('"', '""')}"`;
  }
  return texto;
}

// Formata data/hora em pt-BR
function dataBr(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const dia = d.toLocaleDateString("pt-BR");
  const hora = d.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${dia} ${hora}`;
}

// Centavos viram valor com vírgula para leitura no Excel em português
function reaisCsv(centavos) {
  return (centavos / 100).toFixed(2).replace(".", ",");
}

// A lista de pedidos vira o texto da planilha
export function gerarCsv(pedidos) {
  const linhas = ["id;data;cliente;bairro;total;status"];
  for (const p of pedidos) {
    const colunas = [
      p.id,
      dataBr(p.criadoEm),
      p.cliente,
      p.bairro,
      reaisCsv(p.total),
      p.status ?? "recebido",
    ];
    linhas.push(colunas.map(campo).join(";"));
  }
  return "\uFEFF" + linhas.join("\n") + "\n";
}

// Todos os pedidos gravados, já em CSV
export async function pedidosCsv() {
  return gerarCsv(await repositorio.listar());
}
