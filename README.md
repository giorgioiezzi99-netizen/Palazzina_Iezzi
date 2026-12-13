# Palazzina Arabona

Sito della Palazzina Arabona, Via XX Settembre 52, Manoppello Scalo.

Aggiornamento 13 dicembre 2026 — «Prezzi per piano» in `#prezzi` confronta le due unità di ogni piano con i rispettivi collegamenti WhatsApp. Le tabelle HTML restano consultabili senza JavaScript. Per aggiornare i dati, modificare la tabella e il testo del relativo collegamento WhatsApp. L’attico rimanda alla presentazione generale perché la pianta del sottotetto accorpato è una soluzione alternativa. Rimosso dalla pagina il precedente video di concept in fondo al sito.

Aggiornamento 13 dicembre 2026 — In `#stanze`, la pianta interattiva dell’alloggio a sinistra del vano scala permette di scegliere otto ambienti. La foto apre il filmato al punto selezionato. Il collegamento a YouTube usa lo stesso istante. Senza JavaScript le voci dell’elenco aprono direttamente i capitoli su YouTube. Per aggiornare un ambiente, modificare il relativo link in `.room-list` in `index.html`. Il parametro `t` indica i secondi, `data-x` e `data-y` sono coordinate in pixel sulla tavola intera da 1086 × 992 e `data-still` identifica il fotogramma WebP in `assets/stanze/`.

Aggiornamento 13 dicembre 2026 — Tour virtuale «Dopo la pioggia», 1 min 20 s. Il collegamento #tour apre la sezione del nuovo video. Il filmato per il sito viene caricato solo al primo tocco. La riproduzione avviene nella pagina, con i controlli del dispositivo. Fino a 760 px di larghezza o con risparmio dati rilevato si usa il file a 720p. Altrimenti si usa il file a 1080p. Entrambi durano 80 secondi e includono l’audio stereo. Per la versione 4K il collegamento diretto https://youtu.be/X_QWYj_Litg è sempre disponibile, anche senza JavaScript. Le anteprime WebP sono in `assets/tour/`.

Aggiornamento 9 novembre 2026: sostituita la planimetria del piano terra nella scheda Piano terra e giardini e in tutti i collegamenti al visualizzatore con la nuova tavola originale, che distingue le corti degli appartamenti dalla corte del palazzo e indica i parcheggi di pertinenza esclusiva. File: `assets/progetto/pianta-piano-terra-20261109.jpg`.

Aggiornamento 6 novembre 2026: tavola di presentazione generale di Shala Costruzioni in apertura, subito sotto la testata, a larghezza piena e senza ritagli. Immagine originale conservata in `assets/progetto/presentazione-generale-20261106.jpg`, apribile nel visualizzatore con ingrandimento. Il collegamento iniziale del marchio porta alla nuova presentazione.

Listino del 4 novembre 2026: sezione Appartamenti e prezzi con otto unità, due per piano (terra, primo, secondo, attico), superfici degli appartamenti separate dai balconi, giardini e corti private al piano terra, numero di posti auto e prezzi esatti comunicati da Shala Costruzioni tramite il proprietario. Ogni unità ha un collegamento WhatsApp con il proprio numero, piano, superficie e prezzo precompilati. Nessun messaggio viene inviato automaticamente. La planimetria del sottotetto accorpato resta un’ipotesi alternativa; il listino riguarda le due unità separate.

Aggiornamento 4 novembre 2026: quattro nuovi rendering originali del fronte e del retro, di giorno e di sera, nella galleria Architettura. Aggiunta una terza scheda alle soluzioni abitative con la pianta del piano terra, giardini e area parcheggi. La proposta commerciale precedente resta consultabile nella sezione Piano strada, di giorno e di sera. Le cinque nuove immagini sono conservate senza alterazioni in `assets/progetto/`, con suffisso `20261104`.

Aggiornamento 31 ottobre 2026: rendering originali di giorno e sera, confronto interattivo fra piano tipo con due appartamenti e tavola del sottotetto con un’unica abitazione, possibilità commerciale o residenziale al piano strada. Il film esterno originale è mantenuto e descritto come concept.

Sezione Contatti con i recapiti ufficiali di Shala Costruzioni: telefono +39 347 740 5570, email costruzionishala@gmail.com, Via XX Settembre 109, 65024 Manoppello Scalo (PE), orari Lun–Sab 08:00–19:00. Fonte: https://www.shala-costruzioni.it/contatti/. Link WhatsApp al numero internazionale 393477405570 con testo precompilato relativo alla Palazzina Arabona. L’indirizzo del progetto (civico 52) è distinto dall’indirizzo dell’impresa (civico 109).

HTML, CSS e JavaScript senza framework o build. Le tavole originali sono in `assets/progetto/`, con crediti conservati. Non sono indicate superfici o destinazioni definitive. Se JavaScript non è disponibile, le due planimetrie restano visibili e i collegamenti alle immagini funzionano direttamente.

Avvio locale: `python3 -m http.server 8000` e visita `http://localhost:8000`.

Sito principale: https://palazzina-arabona.vercel.app/. Pubblicazione di produzione tramite il progetto Vercel `palazzina-arabona`, collegato al repository GitHub `giorgioiezzi99-netizen/Palazzina_Iezzi`. GitHub Pages conserva la copia precedente allo stesso percorso.

## Impresa esecutrice e font

Realizzazione a cura di Shala Costruzioni, come indicato dal proprietario. Logo originale per fondo chiaro: https://www.shala-costruzioni.it/wp-content/uploads/2020/09/logo-shala-costruzioni.png. Logo originale per fondo scuro: https://www.shala-costruzioni.it/wp-content/uploads/2020/09/Logo-Shala-Costruzioni-per-sfondo-scuro-768x295.png. Entrambi collegati a https://www.shala-costruzioni.it/. I file originali sono conservati senza alterazioni.

Titoli: Cormorant Garamond Regular, servito in locale; licenza in `assets/fonts/OFL-Cormorant-Garamond.txt`.
