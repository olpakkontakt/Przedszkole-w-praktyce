# Przedszkole w praktyce

Statyczna strona e-booka „11 doświadczeń edukacyjnych bez chaosu”. Do uruchomienia wystarczy Python 3 lub dowolny serwer plików statycznych.

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory public
```

Otwórz stronę główną serwera na porcie 3000. Netlify odczyta katalog publikacji z `netlify.toml`. Na innym hostingu statycznym opublikuj zawartość katalogu `public`.

## Włączenie sprzedaży

1. Załóż produkt w wybranej platformie (np. Naffy lub Easycart) i dodaj pełny PDF po stronie platformy. Ustaw cenę i sposób dostarczania pliku kupującym.
2. Uzupełnij `public/oferta.js`. Wklej adres HTTPS koszyka w `koszyk`, wpisz liczbę w złotych w `cenaPLN` i podaj zatwierdzony opis dostawy w `dostawa`.
3. W tym samym pliku podaj dane sprzedawcy, e-mail i adresy HTTPS dokumentów. Przycisk płatności pojawi się po uzupełnieniu tych informacji.
4. Sprawdź cenę, dokumenty, działanie koszyka i odbiór pliku za pomocą trybu testowego platformy, jeśli jest dostępny. Usuń znacznik `noindex` z `public/index.html`, gdy strona ma być indeksowana.

Katalog publiczny zawiera obrazy okładki oraz dwóch stron demonstracyjnych (3 i 12). Pełny PDF należy przechowywać na platformie sprzedażowej poza katalogiem publikacji i repozytorium.
