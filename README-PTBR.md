# barq-app-validation-materials

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21858134.svg)](https://doi.org/10.5281/zenodo.21858134)

Materiais de validação da acurácia do cálculo do IGRQ (Índice Geral de Risco de Quedas) utilizado no BARQ App, referentes ao estudo *"Validation of the Reproducibility and Equivalence of the BARQ Mobile Application for Assessing Fall Risk in Older Adults"*.

Este repositório **não contém o código-fonte completo do aplicativo BARQ**, que é mantido em repositório privado por se tratar de produto proprietário. Aqui estão disponibilizados apenas os materiais relacionados à validação estatística/técnica reportada no artigo, para fins de transparência e reprodutibilidade científica.

## O que tem aqui

- `test/igrq.test.ts` — suíte de testes automatizados (Jest) com os 50 casos utilizados para verificar a acurácia do cálculo do IGRQ.
- `docs/script-original.png` — captura de tela do script utilizado originalmente para gerar os casos de teste (ver linha do tempo abaixo).
- Este README, em português e em inglês (`README-EN.md`).

## Linha do tempo do processo de teste

Para deixar claro como esses materiais foram produzidos, sem esconder nenhuma etapa:

1. **Geração inicial (versão 1.0 do app)**: foi escrito um script simples em TypeScript, com funções que geravam valores aleatórios dentro dos intervalos válidos de cada domínio do IGRQ (`getRndNumber` e `getRndBoolean`). Esse script gerou 50 casos de teste, comparando o resultado calculado pelo app com o cálculo manual.

2. **Perda do script e da planilha de resultados**: por inexperiência da equipe técnica na época, o script gerador foi apagado após a geração dos casos, e a planilha com os 50 resultados originais também não foi preservada em formato reutilizável. Restaram apenas registros parciais (capturas de tela) desse processo.

3. **Reconstrução como teste de regressão (versão 1.1 do app)**: a partir dos registros remanescentes, os 50 casos foram reconstruídos e formalizados como uma suíte de testes automatizados em Jest. Importante: esse teste **não reproduz o processo aleatório original** — ele verifica se a implementação atual do cálculo do IGRQ continua produzindo os mesmos resultados que foram obtidos e registrados na etapa 1. Ou seja, é um teste de regressão, não uma nova geração independente dos casos.

Essa distinção é intencional e está descrita também no manuscrito, para que revisores e leitores entendam exatamente o que o teste garante.

## Sobre a refatoração da v1.1

A versão 1.1 do aplicativo é uma refatoração da v1.0 (mesma funcionalidade, código reorganizado), realizada com o auxílio de uma ferramenta de IA (OpenCode). O processo seguiu boas práticas: antes de qualquer alteração, foi criada uma suíte de testes que preservasse o comportamento existente do sistema, e a refatoração só prosseguiu validando continuamente esses testes.

## Como rodar o teste

Este repositório é autocontido — não depende do código-fonte do aplicativo BARQ. Para executar a suíte e verificar os 50 casos por conta própria:

```bash
# 1. Clonar o repositório
git clone https://github.com/<usuario>/barq-app-validation-materials.git
cd barq-app-validation-materials

# 2. Instalar as dependências
npm install

# 3. Rodar os testes
npm test
```

Se tudo estiver correto, os 50 casos (`Person 1` a `Person 50`) devem aparecer como `PASS`, confirmando que a implementação da função `calculateIgrq` reproduz os resultados registrados originalmente.

## Versão avaliada no estudo

O estudo avaliou especificamente a **versão 1.0** do aplicativo. Um link estável para essa versão está disponível no manuscrito, publicado separadamente do domínio principal (que segue recebendo atualizações, incluindo a v1.1).