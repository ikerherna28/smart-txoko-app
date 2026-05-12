# Smart Txoko - Gastronomia Elkarteetarako Kudeaketa Sistema Aurreratua

![Smart Txoko Banner](frontend/assets/img/SmartTxoko_logo-SF.png)

## 📌 Proiektuaren Deskribapena
**Smart Txoko** Gastronomia Elkarteak (Txokoak) digitalizatzeko eta kudeatzeko berariaz garatutako software soluzio oso bat da. Proiektu hau **Gradu Amaierako Lan (TFG)** gisa garatu da **Tolosaldea LHI** ikastetxean, Plataforma Anitzeko Aplikazioen Garapena (DAM) ziklorako. Garatzailea: **Iker Hernandez Navas**.

Sistema honek bazkideen gastuak, inbentarioaren kontrola eta mahaien erreserbak kudeatzeko modu tradizionala (papera eta boligrafoa) atzean uzten du. Erabat digitalizatutako eta zentralizatutako plataforma baten bidez, eraginkortasuna, gardentasuna eta erabilerraztasuna bermatzen dira, bazkide guztien profil teknologikoa errespetatuz.

## ✨ Ezaugarri Nagusiak
- **Salmenta Puntu Zentrala (TPV)**: Bazkideek euren edariak eta bestelako produktuak modu erraz eta azkarrean erosteko interfaze ukigarria.
- **Erreserba Sistema Interaktiboa**: Txokoko mahaien banaketa erakusten duen mapa bisuala. Erabiltzaileek mahaiak erreserbatu edo askatu ditzakete klik bakar batekin.
- **Bi Hizkuntzatan (Elebiduna)**: Aplikazio osoa Euskaraz eta Gaztelaniaz dago erabilgarri.
- **Sare Lokaleko Sinkronizazioa**: Interneteko konexiorik gabe funtziona dezake. Backend-a ordenagailu nagusi batean exekutatzen da (Node.js + SQLite), eta Txokoko Wi-Fi sarera konektatutako edozein gailutik (Mugikorra, Tableta, PC) sartu daiteke sistemara, datuak denbora errealean eguneratuz.
- **Administrazio Panela**: Administratzaileek produktuak sortu, inbentarioa kudeatu, bazkideen saldoak aldatu eta salmenten PDF txosten historikoak atera ditzakete.
- **Eskudirutan zein Saldotan Ordaintzeko Aukera**: Bazkide bakoitzak bere kontu birtuala (saldoa) erabil dezake edota kutxan eskudirua sartu.

## 🚀 Zergatik da erabilgarria eta berritzailea TFG hau?
Gehienetan Txokoetan sistema arkaikoak erabiltzen dira. Koaderno zaharretan idazteak koadratze arazoak eta inbentario-galerak sortzen ditu. **Smart Txoko**-rekin:
1. **0 Latentzia**: Dena sare lokalean exekutatzen da.
2. **Pribatutasun Osoa**: Datuak ez daude hodeian zintzilik, Txokoko ordenagailuan bertan baizik (SQLite erabiliz).
3. **Plataforma Anitza (Responsive)**: Web teknologiekin egina dagoenez, hardware eskakizunak oso txikiak dira. Edozein pantailatara egokitzen da, bai terminal finko batean, bai bazkide bakoitzaren mugikorrean.

## 🛠️ Nola Instalatu eta Exekutatu

### 1. Baldintzak
- [Node.js](https://nodejs.org/) (v16 edo berriagoa) instalatuta izatea.

### 2. Instalazioa
Ireki terminal bat, joan proiektuaren karpetara eta deskargatu dependentziak:
```bash
cd smart-txoko
cd backend
npm install
```

### 3. Zerbitzaria Abiarazi (Backend + Frontend)
Datu-basea (SQLite) eta web zerbitzaria martxan jartzeko:
```bash
node server.js
```
Une honetan, zerbitzaria `http://localhost:3000` helbidean egongo da martxan.

### 4. Gailu Anitzeko Konexioa (Mugikorra + PC)
Aplikazioa gailu ezberdinetatik batera probatzeko:
1. Ireki terminal berri bat (edo CMD Windowsen) eta idatzi `ipconfig` (edo `ifconfig` Mac/Linuxen) zure sare lokaleko IP-a jakiteko (Adibidez: `192.168.1.55`).
2. Zure telefono mugikorrean (PC-aren Wi-Fi berdinera konektatuta egon behar du), ireki nabigatzailea eta joan helbide honetara: `http://192.168.1.55:3000`.
3. Listo! Orain mugikorretik eskatzen duzuna automatikoki PC-ko inbentarioan erregistratuko da.

## 👤 Demorako Kredentzialak (Probak egiteko)
Landing Page nagusian (Web de Venta) aplikazioaren **Demo** bat txertatuta dago. Demo horretan funtzio kritiko batzuk blokeatuta daude segurtasunagatik, baina funtzionamendua ikusteko primerakoa da.

* **Bazkide arrunta**
  * Bazkide Zenbakia: `999`
  * PIN Kodea: `1234`
* **Administratzailea**
  * Bazkide Zenbakia: `000`
  * PIN Kodea: `0000`

---
*Garatua ilusioz, teknologiak ohitura onak (Gastronomia Elkarteak) hobetu ditzakeela sinetsiz.*
