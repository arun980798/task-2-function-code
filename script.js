function arrop(){
  let ele = null;
  let fruits = ["apple", "banana", "mango", "orange", "grapes"];

   ele =fruits.shift();
   fruits.push(ele);
   console.log(fruits)

}

arrop();