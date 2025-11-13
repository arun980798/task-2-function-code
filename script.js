function pure(a,b){
  console.log(a+b)
}

pure(23,43);


let count = 0;
function impure(){
count = count+1
console.log(count)
}

impure();
//this is impure function keuke ye function ke bhar ke count ke value ke chnage kar deya 