// function first(callback){
//     setTimeout(()=>{
//         console.log('first')
//         callback()
//     },4000);
// }
// function second(callback){
//     setTimeout(()=>{
//         console.log('second')
//         callback()
//     },2000);
// }
// function third(){
//     setTimeout(()=>{
//         console.log('third')
//     },1000);
// }

// first(()=>{
//     second(()=>{
//         third()
//     })
// })
// second()
// third()

// function first(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             try{
//                 console.log('first')
//                 resolve('first completed')}
//             catch(error){
//                 reject(error in first)}
//         },4000)
//     })
// }
// console.log(first())


//------------------------------------------------
function first(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            try{
                console.log('first')
                resolve("first completed")
            }catch(error){
                reject('error in first')}
        }, 4000);
    })
}
function second(){
    setTimeout(() => {
        console.log("second")
    }, 2000);
}
first().then((data)=> {
    second()
})


//------------------------------------------------
first().then((data)=>{
    return second()
}).then(data=>{
    third()
})


//------------------------------------------------
async function run(){               //alternative for above
    await first()
    await second()
    third()
}
run()