function sayhello(){
  console.info("hello arun");
}

sayhello()


function add (a ,b){
  return console.log(a+b);

}
add(5,5)




function defpar(name  = "user"){

  console.log(`hii ${name}`)

}

defpar()




function addall (...num){
  let total = 0

  for (let number  of num){
    total = total +number;

  }
  return total
}

console.log(addall(23,43,43,4,4,3,2,4,5,6,54,65,4,6,54,3,7,65,4,456,65,44,5,654,));



(function (){
  console.log("i run instent")
})();


function out(){
  let value = 12;
  function inner (){
    console.log(value);
  }
  inner();

}
out();


function  fall (){
  let arr = ["apple" , "manog", "bananana", "graps","orange"];
  let data = null;
  data = arr.shift();
  arr.push(data);
  console.log(arr)
  //in this i remove a frute in starting and add  in the end 


}

fall()


function loopoi(){
  let numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  for (let i =0 ;i<numbers.length ;i++){
    console.log(numbers[i])
  }

}

loopoi()



function objoo (){
  let person = {
    name: "Arun Rajput",
    age: 22,
    city: "Delhi",
    gender: "Male",
    email: "arunrajput@gmail.com",
    phone: 9876543210
  };

  for(let key in person){
    console.log(`${key} : ${person[key]}`)
  }
}

objoo();



setTimeout(function(){
  console.log("times up ");
} ,2000)