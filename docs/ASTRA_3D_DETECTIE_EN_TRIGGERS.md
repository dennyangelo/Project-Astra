# Astra 3D Detectie, CAN-bus, GPS-Normalisatie & Triggers

Dit document beschrijft exact hoe elk 3D-onderdeel en elke 3D-scene in Astra werkt: wat uit de **CAN-bus / MyCar (`com.qf.vehicle`)** komt, wat via **GPS (`HeadingTracker`, `LocationFeed`, `carLayer.ts`, `drive.ts`)**, wat via **Frontcam / `RoadWatch`** op de gekoppelde telefoon komt, wat via **Audio Visualizer** draait, en welke **MyCar / Unit instellingen** aan moeten staan voor volledige detectie.

---

## 1. Overzicht van alle 3D-scenes (`astra-3d-stage` + `astra-3d-drive`)

| Scene ID (`SceneModeId`) | Wat je ziet | Primaire trigger op de headunit (`AstraDrivePanel.kt`) | Alternatief / Fallback als CAN-bus signaal ontbreekt |
|---|---|---|---|
| `nav_drive` | 3D Astra op MapLibre-kaart met gebouwen, route, rijstrookpijlen, lichtbundels & neon/straatlantaarns | Standaard tijdens rijden / wanneer `scenes = true` en geen hogere alert actief is (`startSceneFeed()`) | GPS + Overpass/route + `LocationFeed` |
| `shutdown` | Motor-uit close-up voor/rechts; lampen en interieur-LEDs faden uit | `ignitionFlow() == false` via `K.IGNITION` (`share:2` byte 6 bit 7 `0x80` of broadcast/MCU) | Handmatige test / Simulator `ACC OFF` |
| `deuren` | Specifieke portier-/klep-/motorkap-camera rond de openstaande deur(en) | `DoorAlertOverlay.alert` -> `K.DOORS` (`share:3` byte 2: `0x80` LV, `0x40` RV, `0x20` LA, `0x10` RA, `0x08` klep, `0x04` motorkap) | Moet via MyCar `KeyDoorNotShow = 0` geactiveerd zijn; anders Simulator/Remote `SCENE` |
| `gordels` | Cabin/seatbelt dive naar niet-vastgeklikte gordel(s) | `BeltAlertOverlay.forScene` -> `K.DRIVER_BELT` (`share:2` byte 5 bit 3 `0x08` bestuurder, bit 2 `0x04` passagier) | MyCar `KeySafeBeltTip = 1`; of Simulator/Remote `SCENE` |
| `stoplight` | Stoplicht-wachtscene met voorcamera-hoek en groen-licht indicatie | Verkeerslicht langs route / `stoplightGreen` status (of telefoon `RoadWatch` camera-detectie) | Kan in `3D Stage` / Simulator / Remote getest worden (`stoplight`) |
| `emergency` | Rode/blauwe corridor ("Hulpdienst nadert: maak een vrije baan / ga naar rechts") | `AstraDrivePanel.updateEmergency`: Flitsmeister/Waze/Live `TrafficKind.EMERGENCY` melding < 1500m vóór of < 300m achter de auto (`> 22 m/s` = snelwegtekst) | Kan via Simulator/Remote (`emergency`) getest worden |
| `rearcam` / `signaal` | 3D parkeersensoren (PDC) + meedraaiende trajectlijnen bij achteruit | `reversingFlow()` -> `K.REVERSE` (`sys.qf.backcar_state` / `BACKCAR_START`) + `K.RADAR` (`share:4`) + `K.STEERING_ANGLE` | Camera zonder CAN-radar toont stuur-traject als `KeyTrackSwitch = 1` aan staat |
| `interieur` | Interieur/sfeerverlichting close-up | Gekoppeld aan dashboard/nacht-verlichting & muziekbeat in `astra-3d-stage` of testmenu | Remote / Settings `SceneTest("Interior", "interieur")` |
| `idle` | Rustende parkeerhouding op de grondplaat | 3D Stage (`AstraViewport.tsx`) in ruststand zonder rit | Direct kiesbaar via Stage/Simulator |

> Let op prioriteit in `AstraDrivePanel.startSceneFeed()`:
> `test` (handmatig) -> `!scenes` (`nav_drive`) -> `ignition == false` (`shutdown`) -> `doors != null` (`deuren`) -> `belt` (`gordels`) -> anders `nav_drive`.

---

## 2. Hoe worden auto-functies gedetecteerd? (CAN-bus vs Fallback)

### A. Verlichting (`CarBoxData.kt` + `AstraDrivePanel.kt`)
Uit `com.qf.vehicle.action.DATA_SHARE` (`SHARE_BODY`, magic `0x2E`, type `0x02`):
- **Grootlicht (`CarLight.MAIN_BEAM`)**: byte 2, bit 7 (`0x80`) -> `headlights = 1.45`
- **Dimlicht (`CarLight.DIPPED`)**: byte 2, bit 6 (`0x40`) of `K.HEADLIGHTS == true` -> `headlights = 0.88`
- **Mistlicht voor (`CarLight.FRONT_FOG`)**: byte 2, bit 5 (`0x20`)
- **Mistlicht achter (`CarLight.REAR_FOG`)**: byte 2, bit 4 (`0x10`)
- **Stadslicht / DRL (`CarLight.SIDELIGHTS`)**: byte 3, bit 7 (`0x80`) -> `headlights = 0.38`
- **Alles uit**: `headlights = 0.0` (koplampen, achterlichten, emissive lenzen, ground cone en grondreflectie staan op `0`, precies synchroon tussen Nav-kaart en 3D-scenes).
- **Fallback**: `Settings.System.dim_screen = 1` + MCU lichtsignaal geeft minimaal aan of dimlicht/nachtstand aan is als je CAN-box losse lichtbits niet uitzendt.

### B. Knipperlichten & Alarmlichten
Uit `SHARE_BODY` (`share:2`):
- **Knipperlicht rechts**: byte 2, bit 3 (`0x08`) -> `K.INDICATORS.right`
- **Knipperlicht links**: byte 2, bit 2 (`0x04`) -> `K.INDICATORS.left`
- **Alarmlichten (`CarLight.HAZARD`)**: byte 2, bit 1 (`0x02`) -> zet beide flanken aan.
- **Route-knipperlicht-fallback (`drive.ts`)**: Wanneer je rijdt met een route én zowel echte CAN-knippers als een expliciete simulator-turn uit zijn (`!car.canIndicators`), kan bochtbegeleiding bij naderen van een afslag automatisch het voorbereidende knipperlicht tonen. Zodra CAN of Simulator L/R/Hazard aanstuurt, heeft dat altijd 100% voorrang.

### C. Voetrem, Handrem & Snelheid/RPM
- **Handrem (`K.HANDBRAKE`)**: `SHARE_BODY` byte 6, bit 4 (`0x10`).
- **Voetrem (`K.BRAKE`)**: Niet elke Raise/PSA/Opel CAN-box stuurt een apart `SHARE_BODY` voetrem-bit mee (wel zijn soms ruwe ongemapte bits in `share:2` of `can:` zichtbaar — test dit direct met de nieuwe **CAN Test** app!).
- **Fallback bij afwezigheid CAN-rem**:
  1. In `TrafficTestDrive.kt` / `CarSim.kt` wordt `K.BRAKE = true` gezet bij afremmen voor bochten of stoplichten.
  2. In de 3D-kaart (`carLayer.ts`) gaan remlichten automatisch feller branden bij duidelijke vertraging (snelheidsdaling) óf wanneer `brake` / simulator-rem actief is.

### D. Stuurhoek (`K.STEERING_ANGLE` in `CarBox.kt`)
Drie lagen op de QF-headunit:
1. **Fijne hoek via broadcast (`com.qf.vehicle.action.swa`)**: `extra_angle` (tienden van graden) en `extra_rate` (max stuuruitslag, bijv. `780°`), gedeeld door stuurverhouding (`15.8 : 1` in `AstraDrivePanel.kt`, begrensd op `[-34°, +34°]` voor de voorwielen).
   - **Belangrijk**: Deze fijne broadcast wordt door `com.qf.vehicle` **alleen verstuurd als `Settings.Global.KeyTrackSwitch = 1` aan staat** (Camera -> Hulplijnen)!
2. **Grof vervolg via `Settings.Global.KeyDefaultTraceAngle`**: `0..90` met `45 = rechtuit`. Wordt gebruikt als fallback zodra de broadcast stopt.
3. **GPS-bocht fallback (`carLayer.ts`)**: Als de CAN-box tijdelijk geen `steerDeg` levert (`null`), berekent de 3D auto een vloeiende wielhoek op basis van werkelijke koersverandering (met yaw-deadband `< 0.045 rad/s` zodat stilstaande GPS-jitter de wielen niet laat trillen).

### E. Muziek-reactiviteit & Neon / Straatlantaarns (`AstraDrivePanel.kt`, `scenery.ts`, `drive.ts`)
- **Wanneer geactiveerd**: `AstraDrivePanel.Beat` gebruikt Android `Visualizer(0)` op de audio output mix (vereist permissie `RECORD_AUDIO` + `MODIFY_AUDIO_SETTINGS`) en meet de laagfrequente energie (`40–160 Hz`) relatief t.o.v. de recente piek (`0.0..1.0`, ~20 Hz).
- **Wat reageert erop in 3D**:
  - **Neon wegen & straatlantaarns (`scenery.ts` `streetLamp()`, `drive.ts` `pulseNeon()`)**: Langs je actieve route staan 3D lantaarnpalen + neongloed langs gebouwen/wegen die op de bas meepulseren (`prefs.mapMusic` + live muziekenergie `AstraDrive.music(v)`).
  - **Achterlichten & interieur-LEDs**: Reageren ook op muziekbeat (`prefs.musicLights`) in de 3D Stage en tijdens rijden wanneer muziek actief is.
  - **Thema (`prefs.mapTheme`)**: Kies in Settings of via Phone Link tussen `Astra`, `Neon`, `Muziek` of `Dag`, plus onafhankelijk `ambientMode` (`Auto`, `Dag`, `Schemer`, `Nacht`) zodat licht, schaduwen en straatlantaarns altijd kloppen met het gekozen kaartthema.

### F. Frontcam / Telefoon `RoadWatch` (`astra-link` + `RoadAlertOverlay.kt`)
Wanneer de Astra Link companion app op je telefoon vooruit kijkt (`RoadWatchActivity`, `RoadWatch.kt`, `RoadDetector.kt`):
- Gebruikt CameraX + TFLite objectdetectie (`RoadDetector`) en GPS vooruit:
  - Detecteert **rijstroken & voorliggers** (`RoadSketch` -> `DrawnRoadTile`),
  - Waarschuwt wanneer verkeer vóór je wegrijdt (`movedOff`) of als je van rijstrook wijkt (`lanes`),
  - Leest **verkeersborden / snelheidslimieten** (`SignReader` / `SignClassifier`),
  - Stuurt live events over `PhoneLink` naar de headunit zonder dat een extra CAN-interface nodig is.

---

## 3. GPS-Normalisatie & Opslaan van Parkeer-oriëntatie (N / O / Z / W)

Om te voorkomen dat de auto bij stilstand of slechte GPS rondtolt ("zwabbert"), werkt Astra in twee stappen:

1. **Kotlin-laag (`HeadingTracker.kt` + `LiveFeeds.kt`)**:
   - Boven **`3.0 km/u` (`MOVING_KMH`)** wordt de GPS-koers geaccepteerd en omgekeerd bij achteruitrijden (`pointing(bearing, reversing)`).
   - Tussen **`1.5 – 3.0 km/u`** (inparkeren): koers wordt alleen bijgewerkt als de nauwkeurigheid `<= 12 m` is én je minstens **`4.0 m` (`CREEP_M`)** verplaatst bent sinds het vorige anker.
   - Onder **`1.5 km/u`**: de richting wordt **bevroren** (`prev`).
   - **Opslag bij parkeren/afsluiten**: Elke ~5s (`SAVE_HEADING_MS`) slaat `LocationFeed` de genormaliseerde koers (`KEY_HEADING`) en GPS-positie (`KEY_HEADING_AT`) op in `SharedPreferences("location_feed")`.
   - **Herstel bij volgende start (`restoreHeading`)**: Bij opstarten laadt `LocationFeed` meteen je opgeslagen parkeer-kompasrichting. Zolang de eerste nieuwe GPS-fix binnen **`50 m` (`RESTORE_WITHIN_M`)** valt, blijft de auto exact in de geparkeerde windrichting (N/O/Z/W) staan totdat je echt weer wegrijdt! Ook via Phone Link (`CarWhereabouts` -> `CarLocation.headingDeg`) wordt die richting gedeeld.
2. **3D WebGL-laag (`carLayer.ts` `pushFix` + `drive.ts` `location`)**:
   - **Bewegings-hysterese**: Negeert kop-/richtingupdates als `speed < 1.2 m/s` én verplaatsing `< 2.2 m` (GPS-ruis bij stilstaan laat de 3D auto niet draaien).
   - **Route Map-Matching (`drive.ts`)**: Wanneer je een route rijdt en binnen **`18 m`** van je route zit, klikt de auto zachtjes (65% blend) naar de wegas en neemt boven `2.0 m/s` de weg-bearing over (net als Waze / Google Maps).

---

## 4. Vereiste Instellingen (MyCar / CarSettings / Astra) + CAN Test app

Controleer voor de beste CAN-bus detectie op de headunit:
1. **`Settings.Global.KeyTrackSwitch = 1`** *(Camera -> Hulplijnen / Guide lines)*: verplicht voor vloeiende stuuruitslag (`swa`).
2. **`Settings.System.KeyCarInfoEnable = 1`** *(MyCar -> Car info page)*: zorgt dat `com.qf.vehicle` body-data deelt.
3. **`Settings.System.KeyAcPopupWindow = 1`** *(MyCar -> Climate pop-up)*: vereist voor live `SHARE_AC` airco-updates naar bovenbalk & kaart-overlay.
4. **`Settings.System.KeyDoorNotShow = 0`** *(MyCar -> Door pop-up AAN)* & **`KeySafeBeltTip = 1`**: vereist voor `SHARE_DOORS` & gordelmeldingen (zet Astra's eigen 3D scenes aan in `Astra Drive` zodat dubbele pop-ups onderdrukt worden).
5. **`Settings.System.dim_screen = 1`** *(Display -> Dim with headlights)*: extra fallback voor dimlicht-status.

### Gebruik van de aparte **CAN Test** app op de unit:
Open het app-icoon **CAN Test** (of via *Settings -> Car & cameras -> CAN Test*) in je auto en druk op **Start Auto-Scan (15 stappen)**. Voer per stap de handeling uit (knipper L/R, gevarenlicht, stadslicht, dimlicht, grootlicht, mistlicht V/A, voetrem, handrem, stuur draaien, achteruit, deur, airco):
- **ASTRA + CAN OK (Groen)**: Jouw CAN-box stuurt dit signaal én Astra herkent het al direct.
- **RUW SIGNAAL GEZIEN (Oranje)**: Jouw Peugeot/Opel CAN-box stuurt wél een fysieke byte/bit-verandering (exact getoond als bijv. `share:2: b[3] 00->40 (b6)`), maar Astra heeft dat specifieke bit nog niet gemapt — maak een screenshot of noteer die code!
- **NIET ONTVANGEN (Rood)**: De CAN-box tussen auto en headunit geeft dit signaal helemaal niet door op de CAN/MCU-bus (bijv. bij sommige PSA-boxen voor remlicht of mistlamp).
