let arr = [10, 20, 30, 40];

arr.push(50);
console.log(arr);  

arr.pop();
console.log(arr); 

arr.unshift(5);
console.log(arr);  
arr.shift();
console.log(arr); 

for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}
for(let value of arr){
    console.log(value);
}
arr.forEach((value, index)=>{
    console.log(index, value);
});

