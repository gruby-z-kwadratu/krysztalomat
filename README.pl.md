# Kryształomat

**W tej wersji wszystkie profile i połączenia są symulowane lokalnie.** [Full description in English](README.md)

Kryształomat to prototyp anonimowego bazaru kolekcjonerów. Umbra 07 proponuje Rykoskok za Chichotrop, Iris 12 wycenia swój Iskropląs na 36 żetonów. W czterech stoiskach są okazy z rodzimych i zagranicznych kolekcji oraz próbki z pracowni syntezy. Bazar otwiera się od razu po uruchomieniu. Wybierz **Wymiana** albo **Sprzedaż**, otwórz ogłoszenie i sprawdź, gdzie wystawca zostawił swój adres.

![Bazar z czterema stoiskami, warunkami wymiany i cenami](dokumentacja/bazar-krysztalow.png)

## Uruchom pulpit

Potrzebujesz Node.js 18 lub nowszego z npm. Na GitHubie wybierz **Code → Download ZIP**, rozpakuj pobrany plik i otwórz terminal w katalogu zawierającym `package.json`. Wpisz jedno polecenie.

```sh
npm start
```

W zwykłym terminalu aplikacja spróbuje otworzyć domyślną przeglądarkę. Możesz też kliknąć adres wypisany w terminalu, zwykle `http://127.0.0.1:4173`. Jeśli ten port jest zajęty, serwer wybierze wolny. Kończysz pracę przez **Ctrl+C**. Wszystkie zależności potrzebne do startu dostarcza sam Node.

Podczas edycji uruchom `npm run dev`. Otwarta karta odświeża się po zapisie plików aplikacji.

## Jak powstaje pokój bez adresu

Przełącznik **PL / EN** u góry zmienia język pulpitu, atlasu, scenek i materiałów. Wybrana próbka i pozycja suwaka zostają zachowane. Przy pierwszym starcie aplikacja korzysta z preferencji językowych przeglądarki. Później pamięta Twój wybór lokalnie.

W opowieści Prześwit rozkłada wizytówkę wystawcy na trzy przezrocza. Jedno pamięta okaz, drugie jego pasmo, trzecie chwilę otwarcia. Kupujący dostraja widmo swojej próbki do widma wystawcy. Gdy oba pasują, przezrocza ujawniają **klucz fasetowy** do pokoju na jedną rozmowę. Na bazarze zostaje ogłoszenie. W planach jest forum, na którym każdy okaz dostałby wątek z historią kolejnych wymian.

W pulpicie można obejrzeć ten moment. Pomarańczowa linia śledzi pozycję suwaka, miętowa przerywana linia wskazuje wzorzec. Drobne garby po bokach głównego piku należą do konkretnej próbki. Przełącz Rykoskok na Iskropląs i obserwuj, jak oba przebiegi zmieniają kształt. Przy różnicy najwyżej dwóch nanometrów odblokuje się **Otwórz kanał**. Przycisk **Dostrój do wzorca** pozwala przejść od razu do zgodności.

![Schemat od wybrania próbki przez klucz fasetowy do otwarcia lokalnego kanału](dokumentacja/schemat-przeswitu.png)

## Cztery próbki, jeden dyżur

W kasecie są cztery wymyślone próbki RC. **Rykoskok** daje w modelu dwa piki dopaminy. Pierwszy podrywa operatora z krzesła. Drugi podrywa krzesło, żeby za nim nadążyło. Dalej czekają **Iskropląs**, **Chichotrop** i **Kopniebowzięcie**. Każda próbka ma własną notatkę z próby, punkt strojenia i fotografię poglądową. Strzałki przy zdjęciu przewijają kasetę, a ikona w prawym górnym rogu otwiera powiększenie. Zdjęcia przedstawiają minerały ze zbiorów USGS. Nazwy, widma i opisy działania należą do fikcji Prześwitu.

![Atlas czterech próbek i plansze kalibracyjne](dokumentacja/atlas-probek.png)

**Czat operatora** pozwala sprawdzić obsadę zmiany jeszcze przed strojeniem. **Łącze awaryjne KGP** ma osobną centralę i własny sygnał wywoławczy. W prawym górnym rogu pulpitu przez cały czas widać, kto trzyma rezerwę. Jeśli przy zmianie próbki pojawi się ten sam operator, warto posłuchać, co ma do powiedzenia.

<details>
<summary>Co dokładnie uruchamiam? Szczegóły z puentą</summary>

Prześwit i klucz fasetowy są elementami fikcji. Node udostępnia pliki przeglądarce wyłącznie na adresie zwrotnym komputera. Profile to dane przykładowe zapisane w paczce. Czat operatora otwiera scenę koncertową. KGP oznacza Komendę Główną Pryzmatów. Jej sygnał wytwarza przeglądarka. Program nie wysyła wiadomości, nie wybiera numerów i nie obsługuje transakcji.

R-87 to Rick Astley. Kliknięcie **Otwórz kanał** lub **Czat operatora** natychmiast pokazuje jego koncertowe wykonanie „Never Gonna Give You Up” w Viña del Mar. Wideo i dźwięk pochodzą z dołączonego pliku MP4. Każde otwarcie zaczyna się od refrenu w 3:40. Pasek odtwarzacza daje dostęp do całego nagrania. Po zamknięciu sceny muzyka ustaje. Po obu finałach dostępna jest także karta „Gdzie szukać pomocy”.

</details>

Fotografie oraz ich autorów, źródła krojów pisma i kontaktów pomocowych opisuje [metryka materiałów](dokumentacja/zrodla.md).
