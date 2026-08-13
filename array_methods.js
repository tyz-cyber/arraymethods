let array = [3, 12, 7, 25, 8, 31, 4, 18];
let res;
let ses;
let i;

array.forEach((x,y,z) =>{
     res = array.filter(nums=>{
       return nums > 10
     })
     ses = array.map(nubs=>{
       return nubs *2
     })
     i = array.some(nuss=>{
        return nuss > 30
     })
     
})

console.log(res)
console.log(ses)
console.log(i)
