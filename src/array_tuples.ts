let anything:any;
anything="kayes";
anything=25;
anything=true;
console.log(anything)
//array
let Numbers:number[]=[12,25,48,13,45]
console.log(Numbers)
let a:number=Numbers[0]
console.log(a)
Numbers.push(50)
console.log(Numbers)

//tuple
let tupples:[number,string,boolean]=[25,"kayes",true];
tupples.push(25)//donot need specify over data type
console.log(tupples)
tupples.pop()
console.log(tupples)