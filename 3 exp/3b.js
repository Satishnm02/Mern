let car ={make:"supra" ,model:"mk4" ,year:"2022"};
console.log("orignal properties :", Object.keys(car))
delete car.model;
console.log("after deletion :",car)
console.log("length of object ",Object.keys(car).length)