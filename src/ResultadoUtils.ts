const PESO_PONTUACOES = 8.2;
const PESO_TEMPO_ETUG = 1.4;
const PESO_LINHA_TS = 2.8;
const DIVISOR_IGRQ = 7;

export function calculateIgrq(
  pontuacaoHqa: number,
  pontuacaoUm: number,
  pontuacaoSd: number,
  alcanceFuncional: number,
  tempoEtug: number | null,
  linhaTs: number | null
): number | undefined {
  if (alcanceFuncional > 0 && tempoEtug !== null && linhaTs !== null) {
    return (
      (PESO_PONTUACOES * (pontuacaoHqa + pontuacaoUm + pontuacaoSd) +
        1 / alcanceFuncional +
        PESO_TEMPO_ETUG * tempoEtug +
        PESO_LINHA_TS * linhaTs) /
      DIVISOR_IGRQ
    );
  }
  return undefined;
}