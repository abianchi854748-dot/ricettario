# Ricettario di casa

Il nostro ricettario: ricette in ordine alfabetico, ricerca, etichette, preferite e da provare,
dosi ricalcolate, modalità cucina con i tempi da rispettare, note di cottura, ordine per data o per volte cucinata,
PDF, copia di sicurezza e liste della spesa condivise in tempo reale.

- Le pagine sono servite da GitHub Pages.
- Ricette, foto e liste stanno nel database Firestore del progetto Firebase indicato in `config.js`.
- Entra solo chi ha creato il ricettario e chi ha il codice di invito: lo decidono le regole in
  `firestore.rules`, da pubblicare nella console di Firebase (Firestore Database, Regole).
- Le registrazioni dal sito sono chiuse: gli account si creano nella console di Firebase
  (Authentication, Users, Add user).
- `firebase.js` contiene Firebase JavaScript SDK 13.5.1 (Apache License 2.0),
  `jspdf.umd.min.js` contiene jsPDF 2.5.1 (licenza MIT).
