/**
 * @param {number} num
 * @returns {Promise<number|string}
 */
const buyApple1=(num)=>{
    if(num<5){
        return Promise.resolve(num)
    }
    else{
        return Promise.reject('hiba')
    }
}

console.log('Indul a program')
const res1=buyApple1(6)
console.log(res1)
res1.then((value)=>{
    console.log(value)
}).catch((e)=>{
    console.log(e)
})
console.log('vége a programnak.')
