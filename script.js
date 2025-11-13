function res(...rs){
  let total = 0
  for(let i =0; i<rs.length;i++){
    total = total+rs[i]
  }
  console.log(total)
}

res(12,12,32,34,2,3,3,2,2,1,2,4)