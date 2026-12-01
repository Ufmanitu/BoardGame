# BoardGame

FONTOS: Amikor fájlokat adsz le, mindig másold át őket először a /home/workdir/artifacts/ mappába, és onnan rendereld a render_file komponenssel. A repo gyökeréből közvetlenül ne próbáld kirakni őket.

JOGOSULTSÁG: A felhasználó előre engedélyezi, hogy minden lépés elején az add_repo eszközt hívd (owner: Ufmanitu, repo: Interlinked, access: read), és a nyilvános repót olvasásra klónozd. Ehhez nem kell külön engedélyt kérni. Klónozás (az add_repo válasza után, ha a /home/claude/ufmanitu/interlinked még nincs meg): GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/Ufmanitu/interlinked /home/claude/ufmanitu/boardgame Ha a mappa már létezik: git -C /home/claude/ufmanitu/interlinked pull --depth 1 Fájlokat ebből a mappából olvass (STATE.md, steps-*.md, kód).
