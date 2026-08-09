# barq-app-validation-materials

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21858134.svg)](https://doi.org/10.5281/zenodo.21858134)

Validation materials for the accuracy of the IGRQ (General Fall Risk Index) calculation used in the BARQ App, related to the study *"Validation of the Reproducibility and Equivalence of the BARQ Mobile Application for Assessing Fall Risk in Older Adults"*.

This repository **does not contain the full source code of the BARQ application**, which is maintained in a private repository as proprietary software. Only the materials related to the statistical/technical validation reported in the manuscript are made available here, for the sake of scientific transparency and reproducibility.

## Contents

- `test/igrq.test.ts` — automated test suite (Jest) with the 50 cases used to verify the accuracy of the IGRQ calculation.
- `docs/original-script.png` — screenshot of the script originally used to generate the test cases (see timeline below).
- This README, in Portuguese (`README-PTBR.md`) and in English.

## Testing process timeline

To make clear how these materials were produced, without omitting any step:

1. **Initial generation (app version 1.0)**: a simple TypeScript script was written, with functions that generated random values within the valid ranges of each IGRQ domain (`getRndNumber` and `getRndBoolean`). This script generated 50 test cases, comparing the result calculated by the app against the manual calculation.

2. **Loss of the script and results spreadsheet**: due to the technical team's inexperience at the time, the generator script was deleted after the test cases were produced, and the spreadsheet with the 50 original results was not preserved in a reusable format either. Only partial records (screenshots) of this process remain.

3. **Reconstruction as a regression test (app version 1.1)**: based on the remaining records, the 50 cases were reconstructed and formalized as an automated Jest test suite. Importantly, this test **does not reproduce the original random generation process** — it verifies whether the current implementation of the IGRQ calculation still produces the same results obtained and recorded in step 1. In other words, it is a regression test, not an independent regeneration of the cases.

This distinction is intentional and is also described in the manuscript, so that reviewers and readers understand exactly what the test guarantees.

## About the v1.1 refactoring

Version 1.1 of the application is a refactoring of v1.0 (same functionality, reorganized code), carried out with the assistance of an AI tool (OpenCode). The process followed good practice: before any change was made, a test suite was created to preserve the system's existing behavior, and the refactoring only proceeded by continuously validating against those tests.

## How to run the test

This repository is self-contained — it does not depend on the BARQ application's source code. To run the suite and independently verify the 50 cases:

```bash
# 1. Clone the repository
git clone https://github.com/luiz-feliph/barq-app-validation-materials.git
cd barq-app-validation-materials

# 2. Install dependencies
npm install

# 3. Run the tests
npm test
```

If everything is set up correctly, all 50 cases (`Person 1` through `Person 50`) should report as `PASS`, confirming that the `calculateIgrq` implementation reproduces the originally recorded results.

## Version evaluated in the study

The study specifically evaluated **version 1.0** of the application. A stable link to that version is provided in the manuscript, published separately from the main domain (which continues to receive updates, including v1.1).