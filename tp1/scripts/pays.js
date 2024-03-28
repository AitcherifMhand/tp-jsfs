const numberFormatter = new Intl.NumberFormat();

dataPays.forEach( pays => pays.toString = function() { return `${this.nom} : ${this.population} hab., ${this.superficie}km², ${this.PIB} milliardsUS$` } );
for (let i = 0 ; i < 5; i ++) {
  console.log(`${dataPays[i]}`);
}
/****  QUESTION 2 *****/
console.log(' *** QUESTION 2 ***');

const populationTotale = dataPays.reduce((sum,p) =>sum+p.population,0);

console.log(`population totale : ${numberFormatter.format(populationTotale)}`);
/***********************/


/****  QUESTION 3 *****/
console.log(' *** QUESTION 3 ***');
const findData = function(pays) {
    return dataPays.find(function(country) {
      return country.nom === pays;
    });
  };
 console.log(findData('France').toString());
/***********************/


/****  QUESTION 4 *****/
console.log(' *** QUESTION 4 ***');
const dixpluspeuples =
    dataPays
        .slice()
        .sort((country1, country2) => country2.population - country1.population)
        .slice(0, 10)
        .map(country => country.nom);
console.log(`10 plus peuplés : ${dixpluspeuples}`);
/***********************/


/****  QUESTION 5 *****/
console.log(' *** QUESTION 5 ***');

/***********************/


/****  QUESTION 6 *****/
console.log(' *** QUESTION 6 ***');


/***********************/
