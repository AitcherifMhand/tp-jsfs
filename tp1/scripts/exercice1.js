'use strict';

// une liste pour des tests
const numbers = [2, 3, 5, 4, 10, 6];

/********** EXERCICE 0 ***********************/
console.log(` *** EXERCICE 0 *** `);
/* computes the double of its parameter
 * @param x (number) a number
 * @return (number) the double of *x*
*/
const example = x => x * 2;
// tests
console.log(`example(10) : ${example(10)}`);
console.log(`example(21) : ${example(21)}`);



/* filter and keep the elements of *list* smaller than *max*
 * @param list (Array) list of elements
 * @param max (Any) upper bound filter value
 * @return (Array) list of elements of *list* smaller than *max*
*/
const example2 = (list, max) => list.filter( elt => elt < max );
// tests
console.log(`example2(numbers, 5) : ${example2(numbers, 5)}`);

/*********************************************/

/********** EXERCICE 1 ***********************/
console.log(` *** EXERCICE 1 *** `);
const persons = [ {name : 'timoleon', age : 12 }, {name : 'bilbo', age : 111 }, {name : 'frodo', age : 33 }];
numbers.forEach((elt,i,array) => console.log(`${i} -->${elt}`));
persons.forEach((elt)=> console.log(elt.name+' a '+elt.age+' ans '));
const myForEach=function(array,func){
    let result=[]
    for(let i in array){
       func(array[i],i,array);
    }
}; 
myForEach(numbers,number  =>console.log(number));
myForEach(persons,person  =>console.log(person.name+' a '+person.age+' ans'));
persons.forEach(person  =>console.log(person.name+' a '+person.age+' ans'));
/*********************************************/


/********** EXERCICE 2 ***********************/
console.log(` *** EXERCICE 2 *** `);
//question 1
console.log(numbers.map(elt => elt*10).forEach((elt,i,array) => console.log(`${i} -->${elt}`)));
//question 2
const multiples=function(n,l){
    return l.map(elt => elt*n);
}
console.log(multiples(7,numbers).forEach((elt,i,array) => console.log(`${i} -->${elt}`)));

//question 3
const multiples5=function(l){
    return multiples(5,l);
}
console.log(multiples5(numbers).forEach((elt,i,array) => console.log(`${i} -->${elt}`)));
//question 4
const multiplesFactory=function(factor){
    return function(l){
        return l.map(elt => elt*factor);
    }
}
const multiples100 = multiplesFactory(100);
console.log(multiples100(numbers).forEach((elt,i,array) => console.log(`${i} -->${elt}`)));
typeof(multiples100);
/*********************************************/


/********** EXERCICE 3 ***********************/
console.log(` *** EXERCICE 3 *** `);
//question1
const capitalize = function(word){
        return word[0].toUpperCase()+word.substring(1);
};
console.log(capitalize('mhand'));
console.log(capitalize('timoleon'));
//question2
const majuscules=persons.map(p => p.name=capitalize(p.name)); 
console.log(majuscules);
//question3
const myMap=function(array,func){
    const result = [];
    for(let i in array){
        result.push(func(array[i],i,array));
     }
     return result;
 };
 console.log("Question 4:")
 console.log(myMap(persons, p => capitalize(p.name)));
/*********************************************/


/********** EXERCICE 4 ***********************/
console.log(` *** EXERCICE 4 *** `);
const inf5 =numbers.filter(p=> p<5)
console.log(inf5.forEach((elt,i,array) => console.log(`${i} -->${elt}`)));
//question3 
const createAcronym=function(Phrase){
    const words=Phrase.split(' ').filter(word => word.length > 3).map(p => p=p[0].toUpperCase()).join('');
    return words;
}

console.log(createAcronym('formations en informatique de lille'));    
console.log(createAcronym('société nationale des chemins de fer français'));
/*********************************************/

/********** EXERCICE 5 ***********************/
console.log(` *** EXERCICE 5 *** `);
const nbLetters=function(Phrase){
    let sum=0;
    const arr=Phrase.split(' ').reduce((accumulator, currentValue) => accumulator + currentValue.length,
    sum);
    return arr;
}
const FIL = "Formations en Informatique de Lille";
console.log(nbLetters(FIL));
console.log(`Question 2`);
const max=function(number1,number2){
    return Math.max(number1,number2);
}
const maxNumber=function(Maxnumbers){
    const Max= Maxnumbers.reduce((accumulator, currentValue) => max(accumulator , currentValue));
    return Max;

}
console.log(maxNumber(numbers));
console.log(`Question 3`);
const maxNumber2=function(Maxnumbers){
    const Max=Math.max(...Maxnumbers) ;
    return Max;

}
console.log(maxNumber2(numbers));
console.log(`Question 4`);
const sumNumber=function(...Maxnumbers){
    let sum=0;
    const Max=Maxnumbers.reduce((accumulator, currentValue) => accumulator + currentValue.length,
    sum);
    return Max;

}
console.log(sumNumber(numbers));
/*********************************************/

/********** EXERCICE 6 ***********************/
console.log(` *** EXERCICE 6 *** `);

const lesInvites = ['Tim Oleon', 'Timo Leon', 'Bilbo', 'Frodo', 'Sam', 'Merry', 'Pippin']
const lesReponses = [
                  {nom : 'Sam', present : 'oui'},
                  {nom : 'Tim Oleon', present : 'non'},
                  {nom : 'Bilbo', present : 'oui'},
                  {nom : 'Frodo', present : 'oui'},
                  {nom : 'Timo Leon', present : 'non'},
                 ];
const participants=function(lesInvites,lesReponses){
        const nonPresent=lesReponses.filter(rep => rep.present ==='non').map(rep=> rep.nom);
        const present=lesInvites.filter(present=> !nonPresent.includes(present));
        return present;
}
console.log(participants(lesInvites, lesReponses));
/*********************************************/

/********** EXERCICE 7 ***********************/
console.log(` *** EXERCICE 7 *** `);

/*********************************************/

/********** EXERCICE 8 ***********************/
console.log(` *** EXERCICE 8 *** `);



/*********************************************/
