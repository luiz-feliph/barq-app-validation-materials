import { calculateIgrq } from "../src/ResultadoUtils";

/*
Regression suite for the IGRQ/BARQ calculation.

Converts the table of 50 individuals into parameterized tests via
`test.each`, verifying that the existing implementation continues to
produce exactly the same results. No business rule or implementation
detail was altered here; this suite only exercises the public
`calculateIgrq` function.

Mapping between the JSON fields and the function signature:
  hq  -> pontuacaoHqa (1st arg)
  um  -> pontuacaoUm  (2nd arg)
  sd  -> pontuacaoSd  (3rd arg)
  eq  -> alcanceFuncional (4th arg)
  mo  -> tempoEtug    (5th arg, weight 1.4)
  av  -> linhaTs      (6th arg, weight 2.8)
  age -> not used by the IGRQ formula (kept for identification only).

Note on provenance: these 50 cases were originally generated (app
version 1.0) by a script that produced random values within each
domain's valid range. That generator script and the original results
spreadsheet were not preserved; only partial records remain. The cases
below were reconstructed from those remaining records and formalized as
this regression suite. Accordingly, this test does NOT reproduce the
original random-generation process — it verifies that the current
implementation still returns the same results previously obtained and
recorded during that initial step.
 */

type CasoDeTesteIgrq = {
  name: string;
  age: number;
  hq: number;
  um: number;
  sd: number;
  eq: number;
  mo: number;
  av: number;
  expected: number;
};

const testCases: CasoDeTesteIgrq[] = [
  { name: "Pessoa 1", age: 56, hq: 2, um: 0, sd: 5, eq: 37, mo: 48, av: 1, expected: 18.2 },
  { name: "Pessoa 2", age: 82, hq: 5, um: 5, sd: 7, eq: 35, mo: 36, av: 9, expected: 30.72 },
  { name: "Pessoa 3", age: 38, hq: 6, um: 9, sd: 6, eq: 33, mo: 46, av: 10, expected: 37.8 },
  { name: "Pessoa 4", age: 96, hq: 3, um: 7, sd: 6, eq: 40, mo: 21, av: 4, expected: 24.55 },
  { name: "Pessoa 5", age: 19, hq: 5, um: 9, sd: 4, eq: 31, mo: 29, av: 9, expected: 30.49 },
  { name: "Pessoa 6", age: 95, hq: 6, um: 0, sd: 6, eq: 39, mo: 21, av: 4, expected: 19.86 },
  { name: "Pessoa 7", age: 80, hq: 4, um: 1, sd: 4, eq: 29, mo: 47, av: 8, expected: 23.15 },
  { name: "Pessoa 8", age: 74, hq: 2, um: 0, sd: 5, eq: 16, mo: 37, av: 4, expected: 17.21 },
  { name: "Pessoa 9", age: 29, hq: 6, um: 0, sd: 7, eq: 18, mo: 46, av: 2, expected: 25.24 },
  { name: "Pessoa 10", age: 34, hq: 5, um: 10, sd: 5, eq: 30, mo: 33, av: 11, expected: 34.43 },
  { name: "Pessoa 11", age: 53, hq: 3, um: 0, sd: 4, eq: 30, mo: 17, av: 10, expected: 15.6 },
  { name: "Pessoa 12", age: 51, hq: 7, um: 0, sd: 4, eq: 36, mo: 1, av: 9, expected: 16.69 },
  { name: "Pessoa 13", age: 94, hq: 3, um: 7, sd: 9, eq: 34, mo: 10, av: 5, expected: 26.26 },
  { name: "Pessoa 14", age: 38, hq: 4, um: 3, sd: 5, eq: 36, mo: 5, av: 9, expected: 18.66 },
  { name: "Pessoa 15", age: 71, hq: 5, um: 0, sd: 4, eq: 38, mo: 23, av: 4, expected: 16.75 },
  { name: "Pessoa 16", age: 88, hq: 3, um: 0, sd: 5, eq: 22, mo: 4, av: 10, expected: 14.18 },
  { name: "Pessoa 17", age: 92, hq: 2, um: 7, sd: 4, eq: 13, mo: 53, av: 9, expected: 29.44 },
  { name: "Pessoa 18", age: 84, hq: 1, um: 7, sd: 6, eq: 34, mo: 42, av: 1, expected: 25.2 },
  { name: "Pessoa 19", age: 42, hq: 4, um: 0, sd: 6, eq: 31, mo: 36, av: 7, expected: 21.72 },
  { name: "Pessoa 20", age: 32, hq: 6, um: 7, sd: 4, eq: 32, mo: 30, av: 4, expected: 27.52 },
  { name: "Pessoa 21", age: 24, hq: 4, um: 13, sd: 6, eq: 39, mo: 53, av: 5, expected: 39.55 },
  { name: "Pessoa 22", age: 80, hq: 5, um: 0, sd: 4, eq: 25, mo: 36, av: 9, expected: 21.35 },
  { name: "Pessoa 23", age: 56, hq: 5, um: 7, sd: 8, eq: 28, mo: 56, av: 9, expected: 38.23 },
  { name: "Pessoa 24", age: 43, hq: 6, um: 7, sd: 5, eq: 39, mo: 19, av: 10, expected: 28.89 },
  { name: "Pessoa 25", age: 77, hq: 2, um: 0, sd: 4, eq: 16, mo: 36, av: 11, expected: 18.64 },
  { name: "Pessoa 26", age: 51, hq: 4, um: 0, sd: 7, eq: 34, mo: 56, av: 8, expected: 27.29 },
  { name: "Pessoa 27", age: 99, hq: 3, um: 0, sd: 5, eq: 35, mo: 10, av: 4, expected: 12.98 },
  { name: "Pessoa 28", age: 93, hq: 2, um: 0, sd: 6, eq: 11, mo: 31, av: 1, expected: 15.98 },
  { name: "Pessoa 29", age: 57, hq: 5, um: 7, sd: 8, eq: 40, mo: 47, av: 9, expected: 36.43 },
  { name: "Pessoa 30", age: 42, hq: 2, um: 10, sd: 5, eq: 32, mo: 36, av: 9, expected: 30.72 },
  { name: "Pessoa 31", age: 42, hq: 3, um: 0, sd: 7, eq: 30, mo: 32, av: 2, expected: 18.92 },
  { name: "Pessoa 32", age: 41, hq: 5, um: 0, sd: 5, eq: 39, mo: 17, av: 4, expected: 16.72 },
  { name: "Pessoa 33", age: 49, hq: 3, um: 13, sd: 7, eq: 37, mo: 50, av: 2, expected: 37.75 },
  { name: "Pessoa 34", age: 81, hq: 2, um: 1, sd: 2, eq: 38, mo: 57, av: 3, expected: 18.46 },
  { name: "Pessoa 35", age: 84, hq: 2, um: 0, sd: 8, eq: 25, mo: 38, av: 1, expected: 19.72 },
  { name: "Pessoa 36", age: 77, hq: 3, um: 0, sd: 5, eq: 36, mo: 52, av: 3, expected: 20.98 },
  { name: "Pessoa 37", age: 93, hq: 4, um: 0, sd: 4, eq: 39, mo: 1, av: 2, expected: 10.38 },
  { name: "Pessoa 38", age: 64, hq: 2, um: 7, sd: 3, eq: 40, mo: 28, av: 9, expected: 23.26 },
  { name: "Pessoa 39", age: 50, hq: 2, um: 8, sd: 4, eq: 29, mo: 13, av: 6, expected: 21.4 },
  { name: "Pessoa 40", age: 79, hq: 5, um: 10, sd: 6, eq: 31, mo: 21, av: 10, expected: 32.8 },
  { name: "Pessoa 41", age: 25, hq: 5, um: 0, sd: 5, eq: 37, mo: 43, av: 6, expected: 22.72 },
  { name: "Pessoa 42", age: 90, hq: 3, um: 8, sd: 5, eq: 8, mo: 56, av: 3, expected: 31.16 },
  { name: "Pessoa 43", age: 83, hq: 4, um: 0, sd: 7, eq: 21, mo: 23, av: 9, expected: 21.09 },
  { name: "Pessoa 44", age: 79, hq: 2, um: 0, sd: 3, eq: 32, mo: 28, av: 10, expected: 15.46 },
  { name: "Pessoa 45", age: 72, hq: 3, um: 8, sd: 3, eq: 33, mo: 41, av: 11, expected: 29 },
  { name: "Pessoa 46", age: 82, hq: 1, um: 10, sd: 3, eq: 31, mo: 4, av: 10, expected: 21.2 },
  { name: "Pessoa 47", age: 25, hq: 4, um: 0, sd: 3, eq: 31, mo: 8, av: 3, expected: 11 },
  { name: "Pessoa 48", age: 96, hq: 5, um: 0, sd: 4, eq: 35, mo: 19, av: 11, expected: 18.75 },
  { name: "Pessoa 49", age: 37, hq: 4, um: 0, sd: 8, eq: 8, mo: 14, av: 5, expected: 18.88 },
  { name: "Pessoa 50", age: 96, hq: 3, um: 0, sd: 7, eq: 20, mo: 48, av: 1, expected: 21.72 },
];

describe("IGRQ calculation", () => {
  test.each(testCases)("$name", (testCase) => {
    const result = calculateIgrq(
      testCase.hq,
      testCase.um,
      testCase.sd,
      testCase.eq,
      testCase.mo,
      testCase.av
    );

    expect(result).toBeCloseTo(testCase.expected, 2);
  });
});
