# Kryształomat

**All profiles and connections in this version are simulated locally.** [Pełny opis po polsku](README.pl.md)

Kryształomat is a prototype of an anonymous collectors’ bazaar. Umbra 07 offers Ricobounce for Chucklotrope. Iris 12 puts a price of 36 tokens on Ionskip. Four stalls list natural specimens from domestic and overseas collections as well as lab-grown crystals. The app opens on the bazaar. Filter by **Swap** or **Sale**, choose a listing and see where the exhibitor left their address.

![Four crystal stalls with their sale prices and swap terms](dokumentacja/crystal-bazaar.png)

## Open the console

You’ll need Node.js 18 or later with npm. Select **Code → Download ZIP** on GitHub, extract it, open a terminal in the folder containing `package.json` and run:

```sh
npm start
```

The server will try to open your browser. You can also follow the address printed in the terminal, usually `http://127.0.0.1:4173`. If that port is in use, the server picks a free one. Press **Ctrl+C** to stop. Node supplies all runtime dependencies.

For a live preview while editing, run `npm run dev`. The open tab refreshes when you save an app file.

Choose **PL** or **EN** at the top. On a first visit the console uses the first Polish or English preference in your browser and defaults to English otherwise. A language change keeps the selected specimen and wavelength. The console remembers that choice on this browser.

## A room with no address

In the story, Afterlight splits an exhibitor’s calling card across three transparencies. One holds the specimen, another the band and the third the instant the room opens. The buyer tunes their copy of the spectrum to the exhibitor’s. Once the peaks line up, the transparencies reveal a **facet key** to a room that lasts for one conversation. The listing stays on the bazaar. A collectors’ forum is planned, with a thread tracing each specimen’s swaps.

You can watch that moment on the scope. The orange trace moves with the slider. The dashed mint trace is the reference. The smaller peaks either side of the main one belong to that particular sample. Switch from Ricobounce to Ionskip and both traces change shape. **Open channel** unlocks when you get within 2 nm. **Tune to reference** takes you straight there.

![How a matching pair of spectra opens a local channel](dokumentacja/afterlight-diagram.png)

## Four specimens. One operator on duty.

The tray holds four fictional RC samples. **Ricobounce** produces two dopamine peaks in the simulation. The first gets the operator out of their chair. The second gets the chair up to follow. Further along the tray are **Ionskip**, **Chucklotrope** and **Kickaloft**. Each has its own lab note, tuning point and reference photograph. Use the arrows to change the sample or the corner icon to inspect the photograph. The photographs show minerals from USGS collections. Afterlight supplies the imaginary names, spectra and effects.

![The four specimens and two calibration charts in the English atlas](dokumentacja/specimen-atlas.png)

**Operator chat** lets you reach the duty desk before you tune the channel. The **112 backup line** has its own switchboard and a single ring. This number appears only in the English scene. The green light at the top shows the spare operator is still on shift. If you get the same person twice, let them finish their sentence.

<details>
<summary>What runs on my computer? Includes the ending</summary>

Afterlight and the facet key are fictional. Node serves static files on the computer’s loopback interface. The profiles are packaged examples. Operator chat triggers a local concert scene. The English switchboard answers as Prism Control and the Polish one as Komenda Główna Pryzmatów. The browser synthesises the ring. No telephone call, message or transaction takes place.

R-87 is Rick Astley. Clicking **Open channel** or **Operator chat** immediately shows his live performance of “Never Gonna Give You Up” at Viña del Mar. The bundled MP4 supplies the picture and sound. Each opening starts at the chorus at 3:40. The native controls give access to the whole recording. Closing the scene stops the music. A support card is available after either ending.

</details>

Image credits, font licences and sources for the support card appear in the [materials credits](dokumentacja/credits.md).
