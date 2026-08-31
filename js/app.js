// 1.
// data una lista di prezzi originali, applica uno sconto del 20% a ciascun prodotto
// creare array dei prezzi originali
// const priceTag = [25, 43, 53, 22, 12, 42];

// // creare tramite arrow fx one-liner e .map il nostro nuovo array con i prezzi scontati
// const newPrice = priceTag.map( price => price * 0.8);
// const correctNewPrice = newPrice.map(newPrice => parseFloat(newPrice.toFixed(2)))
// console.table(priceTag);
// console.table(newPrice)
// console.table(correctNewPrice)

// 2.
// data una lista di voti di esami, trova il primo esame non superato
// creare array con voti
// const votiMario = [25, 28, 30, 30, 23, 27, 17, 22];
// const votiHermilda = [23, 22, 30, 20, 28, 28, 15, 29];
// console.table(votiMario);
// console.table(votiHermilda);
// // // creare fx

// const isNotPassedFirst = voti => voti.find((voto) => voto < 18);
// console.log(isNotPassedFirst(votiMario));
// console.log(isNotPassedFirst(votiHermilda));

// 3.
// data una lista di consumi elettrici giornalieri in kWh, stampa ogni consumo. Usa console.warn per i consumi alti

// const dailyConsumption = [2, 0.3, 0.5, 1.5, 1.7, 0.8];
// console.table(dailyConsumption);

// const checkConsumption = dailyConsumption.forEach((kwh) => {
//     if(kwh > 1) {
//         console.warn( 'Consumo alto: ' + kwh);
//     } else if(kwh <1){

//         console.log(kwh)
//     } 
// })

// 4.
// data una lista di nomi, trova solo quelli che hanno una lunghezza tra 3 e 5 caratteri

// const asRomaPlayers = ['Svilar', 'Mancini', 'Malen', 'Dybala', 'Mora', 'Pisilli'];

// console.table(asRomaPlayers);

// const fewLetters = asRomaPlayers.filter(player => player.length >= 3 && player.length <=5);
// console.log(fewLetters)

// 5.
// data una lista di parole, verifica che nessuna abbia un carattere maiuscolo
// const words = ['ciao', 'ferro', 'merce', 'favola', 'gelsomino', 'vernissage'];
// console.log(words)
// const isAllLowercase = words.every(word => word === word.toLowerCase());
// console.log(isAllLowercase)

// 6.
// data una lista di città, verifica se c'è qualche città composta da più parole (es. 'New York')
// const cities = ['Roma', 'Buenos Aires', 'Medellin', 'Cali', 'Bogotà', 'Miami'];
// console.log(cities);

// const moreThanOneWord = cities.some(city => city.includes(' '));

// console.log(moreThanOneWord)

// 7.
// data una lista di calorie consumate, convertile in kJ
// const kcalOut = [120, 21, 34, 58, 157, 98];
// console.log(kcalOut);

// const kJ = kcalOut.map(cal => cal * 4.184 );
// console.log(kJ)

// 8.******************************************
// data una lista di ore lavorate ogni giorno della settimana, stampa per ogni giorno il tempo relativo lavorato, in minuti
// const workHours = ['7', '6:30', '5:50', '8', '7:40', '6:50'];
// const workHours = ['7:00', '6:30', '5:50', '8:00', '7:40', '6:50'];
// console.log(workHours);


// // const changeToMin = workHours => workHours.forEach((hour, i) => {
// //         const [ore, minuti] = hour.split(':').map(Number);
// //         const minutiTot = (ore * 60) + minuti;
// //         console.log(`Giorno ${i + 1}: ${minutiTot} minuti`);
// //         // return `Giorno ${i + 1}: ${minutiTot} minuti`;
// // });

// // changeToMin(workHours);

// // modalità diversa per esecuzione esercizio 8 incompleta

// const changeToMin = workHours => workHours.map((hour, i) => {
//         const [ore, minuti] = hour.split(':').map(Number);
//         const minutiTot = (ore * 60) + minuti;
//         return `Giorno ${i + 1}: ${minutiTot} minuti`;
// });

// const worksHoursToMin = changeToMin(workHours);
// console.log(worksHoursToMin);


// 9.
// data una lista di valutazioni (1-5 stelle), trova solo le recensioni con più di 4 stelle
// const stars = [];


// for (let i = 0; i < 10; i++) {
//     let randomNumb = Math.floor(Math.random() * 5) +1;
//         stars.push(randomNumb);
// }

// console.log(stars)

// const findFiveStars = stars => stars.filter(star => star > 4);

// const fiveStars = findFiveStars(stars);
// console.log(fiveStars)

// 10.
// data una lista di stati di prenotazione ("confermata", "annullata", "in attesa"), trova la prima prenotazione annullata
// const prenotazioni = ['confermata', 'annullata', 'in attesa'];
// console.log(prenotazioni);

// const checkDenied = prenotazioni => prenotazioni.find((stato) => stato === 'annullata');

// const reservationDenied = checkDenied(prenotazioni);
// console.log(reservationDenied);

// 11.
// data una lista di test (true/false), verifica se sono stati tutti superati

// const testExam1 = [true, false, false, true, false, true, true];
// const testExam2 = [true, true, true, true, true, true, true];
// console.log(testExam1)
// console.log(testExam2)

// const checkResults = testExam => testExam.every((result) => result === true);

// const exam1Passed = checkResults(testExam1);

// if(exam1Passed) {
//     console.log('testExam1: exam is passed');
// } else {
//     console.log('testExam1: exam is failed');
// }

// const exam2Passed = checkResults(testExam2);
// if(exam2Passed) {
//     console.log('testExam2: exam is passed');
// } else {
//     console.log('testExam2: exam is failed');
// }

// *******************Prova altra modalità ex 11 con if incompleta
//     {
//         if(result === true) {
//             return `Your exam is passed`;
//         } else if(result !== true) {
//             return 'Your exam is failed';
//         }

// }


// const resultExam2 = checkResults(testExam2);
// console.log(resultExam2);

// 12.
// data una lista di temperature medie giornaliere, verifica se c'è almeno un giorno in cui la temperatura è andata sotto 0
// const dailyTempC1 = [15, 12, 18, 22, 25];
// console.log(dailyTempC1);
// const dailyTempC2 = [-1, 2, 8, -2, 5];
// console.log(dailyTempC2)
// const underZero = dailyTemp => dailyTemp.some(t => t < 0);

// const isTempC1UnderZero = underZero(dailyTempC1);
// console.log(isTempC1UnderZero)

// const isTempC2UnderZero = underZero(dailyTempC2);
// console.log(isTempC2UnderZero);

// 13.
// data una lista di voti in trentesimi, convertili in decimi
// const votiMario30 = [21, 30, 28, 29, 30, 18, 15];
// console.log(votiMario30)

// const change30To10 = voti => voti.map(voto => (voto / 3).toFixed(0));
// const votiMario10 = change30To10(votiMario30);
// console.log(votiMario10);

// 14.
// data una lista di prezzi al supermercato, stampa ogni prezzo con l'IVA al 22% inclusa

// const prezziSupermercato = [15.00, 24.34, 12.50, 21.40, 7.99];
// console.log(prezziSupermercato);

// // 14 A. Esecuzione creando un nuovo array
// const prezziWithIva = prezziSupermercato => prezziSupermercato.map(prezzo => prezzo * 1.22);
// const prezziSupermercatoConIva = prezziWithIva(prezziSupermercato);
// console.log(prezziSupermercatoConIva)

// 14 B. esecuzione rompendo il vecchio array e tirando fuori i valori aggiornati
// const prezziWithIva = prezziSupermercato => prezziSupermercato.map(prezzo => {
//     console.log('Il prezzo ' + (prezzo * 1.22).toFixed(2) + '€ è incluso di IVA al 22%');
// });

// prezziWithIva(prezziSupermercato);


// 15.
// data una lista di punteggi di un test di selezione, trova i candidati con punteggio ≥ 70

// const candidati = [
//     {nome:'Giannini I.', punteggio: 80},
//     {nome:'Giulio D.', punteggio: 72},
//     {nome:'Massimi A.', punteggio: 80},
//     {nome:'Bellini C.', punteggio: 45},
//     {nome:'Corona M.', punteggio: 68},
//     {nome:'Felice V.', punteggio: 70},
//     {nome:'Barusso M.', punteggio: 69}
// ];

// console.table(candidati);

// const checkPassed = candidati=> candidati.filter(candidato => candidato.punteggio >= 70);

// const candidatePassed = checkPassed(candidati);
// console.table(candidatePassed);





