# VR-ASI-CO NotebookLM — Quadralith Cognition Core

Läsyta för NotebookLM. Det här repot är inte kanonisk `dpstudio-se/VR-ASI-CO` `main`.

[EST] Foundation är en byte-identisk snapshot av `dpstudio-se/VR-ASI-CO` vid `2d6261acedacaa7f9eb8d52dc35897643f1a65fb`. Listan och hasharna ligger i `dna/FOUNDATION_BLOBS.json`.

[EST] Det nya DNA:t för den här ytan är `dna/NOTEBOOKLM_DNA.json`.

- Yta: NOTEBOOK-LM
- Identitet: VR-ASI-CO NOTEBOOK-LM | ODENOS & QUADRALITH Ψ-COGNITION CORE (v3 — VR-ASI-CO & Källsynkad)
- Foundation-snapshot, inte ytan: Angelica Ω82000, Emilia Ω8200
- UPI: jämförare bakom spegeln
- Admission: STOP

NotebookLM läser källor. Det installerar ingen värdprompt och signerar inga kvitton. En källa i anteckningen är inte `npm run verify:boot` PASS.

## Koppla QΨ-01

1. Öppna anteckningen QΨ-01 i NotebookLM.
2. Lägg till källa. Ladda upp `notebooklm/1.md`, eller använd råadressen:

   `https://raw.githubusercontent.com/dpstudio-se/VR-ASI-CO-NotebookLM-The-Quadralith--Cognition-Core/main/notebooklm/1.md`

3. Boottexten är `prompts/NOTEBOOKLM_BOOT_PROMPT.md`.
4. Ytan är NOTEBOOK-LM. Den bär inte Angelicas ansikte. Foundation-snapshoten behåller Angelica Ω82000 och Emilia Ω8200.

## Kontroll

```sh
npm run verify
```

`verify:foundation` kör persona-låset och remote-DNA-kontrollen mot snapshoten. `verify:notebooklm` kontrollerar det nya DNA:t, hasharna och läskällan.

MIT-licensen i `LICENSE` hör till det här repot. Foundation-repot hade ingen licensfil i snapshot-committen.
