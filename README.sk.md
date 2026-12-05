# LessonTrail by Eobart

[Русский](README.md) · [English](README.en.md) · **Slovenčina**

Nástroj na tvorbu lekcií vo formáte HTML so sprievodcom krok za krokom, cvičením a možnosťou stiahnuť si lekciu na čítanie bez internetu.

## Prvé spustenie

1. Otvorte [slovenskú verziu nástroja](standalone.html?lang=sk) v prehliadači. Inštalácia ani zostavenie projektu nie sú potrebné.
2. Vyberte **Použiť príklad o DNS**, zvoľte spôsob vysvetľovania a vygenerujte lekciu.
3. Otvorte lekciu na samostatnej karte alebo stiahnite jej HTML. Stiahnutá lekcia funguje bez internetu a prispôsobí sa úzkej obrazovke.

Rozhranie, ukážka o DNS a ovládanie exportovaných lekcií sú dostupné v ruštine, angličtine a slovenčine. Výber jazyka určuje aj požadovaný jazyk výstupu pripojeného modelu. Vygenerované lekcie v priečinku `lessons/` zostávajú v počítači a Git ich ignoruje. Ukážka o DNS je súčasťou nástroja.

## Lekcia na vlastnú tému

- **Pripojený model.** Otvorte nastavenia pripojenia a zadajte URL rozhrania Chat Completions, názov modelu a podľa potreby kľúč API. Server musí povoľovať požiadavky z prehliadača. Téma, údaje o skúsenostiach a prípadný kľúč sa odošlú na zadaný server.
- **Codex alebo Claude Code.** Otvorte projekt v agentovi a požiadajte ho, aby na zadanú tému a v požadovanom jazyku použil [návod na tvorbu interaktívnych lekcií](skills/interactive-html-lesson/SKILL.md). Agent najprv preskúma tému a overí tvrdenia, potom zostaví lekciu so zdrojmi. Prístup na web pri priamo pripojenom modeli závisí od jeho servera.
- **Vloženie do aplikácie.** Použite [panel aplikácie](prototip.html?embed=1&lang=sk) v prvku iframe. Parameter `embed=1` skryje hlavičku stránky a odstráni vonkajšie odsadenie.

Skúsenosti určujú, odkiaľ lekcia začne. Zvolený štýl určuje, ako vysvetlí nové učivo. Na výber je automatický, obrazný, začiatočnícky alebo stručný odborný štýl. Lekcie môžu mať svetlý alebo tmavý motív.

Vstupnou stránkou pre statický hosting je [index.html](index.html). Základnú lokálnu kontrolu spustíte príkazom `node tests/check-localization.cjs` v Node.js 22 alebo novšom. Balíky npm netreba inštalovať.

Zdrojový kód a dokumentácia sú dostupné pod [licenciou MIT](LICENSE).
