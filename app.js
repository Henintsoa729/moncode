//Asembler des tableaux avec concat()
const tab1=[1,2,3]
const tab2=[4,5,6]
const tab3=tab1.concat(tab2)
console.log(tab3);

//Pour savoir si un tableau inclue quelque chose
console.log(tab3.includes(8));

//Pour applatir le tableau
let tableau=[12,13,[1,15,[16]]]
console.log(tableau.flat(2));

//Transformer le tableau en chaine de caractère
let fruit=['pomme','fraise',"ananas"]
console.log(fruit.join('***'));

//Reverser l'ordre des valeurs dans le tableau
console.log(fruit.reverse());

//Appel une fonction en paramètre,paramètre=fonction
function usingCallback(nom){
nom()
}
usingCallback(function(){
    console.log('lily');
    
})
//Simple fonction avec paramètre ,paramètre=variable
function myFunction(a,b){
    let calcul=a*b
    return calcul
}
console.log(myFunction(2,5));


//Prend chaque element dans le tableau
const tableau1=['niry','koto','anja']
tableau1.forEach(function(nom){console.log(nom);
})

//Retourne un nouveau tableau à chaque element executé

const tableau2=[1,2,3]
const resultMap=tableau2.map(function(chiffre){
    return chiffre *2

})
console.log(resultMap);

//retourne un nouveau tableau à partir d'element
let voankazo=['pasteque','banane','fraise']
let resultFilter=voankazo.filter (txt=>txt.length>4)
console.log(resultFilter);

let legume=['carotte','tomate','pomme de terre']
let outFilter=legume.filter(function(y){
    return y.length>4
})
console.log(outFilter)

//Reduire le tableau /nouveau tableau 
let number=[10,12]
let resultReduced=number.reduce(function(a,b){
    return a+b
},20)
console.log(resultReduced);

let number1=[50,12]
let outcomeResult=number1.reduce((a,b)=>a+b)
console.log(outcomeResult);


//Boucle avec des tableaux
let tbaleau3=[7,8,9]
for(let i =0;i<tbaleau3.length;i++){
    console.log(tbaleau3[i]);
    
}



