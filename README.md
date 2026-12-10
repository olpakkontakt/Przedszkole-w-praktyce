# Przedszkole w praktyce

Statyczna strona e-booka „11 doświadczeń edukacyjnych bez chaosu”. Do uruchomienia wystarczy Python 3 lub dowolny serwer plików statycznych.

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

Otwórz stronę główną serwera na porcie 3000. Netlify odczyta katalog publikacji z `netlify.toml`. Na innym hostingu statycznym opublikuj zawartość katalogu `public`.

## Zakup przez Naffy

Wszystkie przyciski zakupu prowadzą do `/kup`. Netlify przekierowuje ten adres do oferty Naffy zgodnie z regułą w `netlify.toml`. Prosty serwer Python wyświetla stronę lokalnie i nie obsługuje tej reguły.

Adres oferty zmienisz w `netlify.toml`, a cenę widoczną na stronie w `public/index.html`. Przy zmianie ceny zaktualizuj również ofertę w Naffy. Opcjonalne dane sprzedawcy i odnośniki do dokumentów wprowadzisz w `public/oferta.js`.

Katalog publiczny zawiera obrazy okładki oraz dwóch stron demonstracyjnych (3 i 12). Pełny PDF należy przechowywać na platformie sprzedażowej poza katalogiem publikacji i repozytorium.
