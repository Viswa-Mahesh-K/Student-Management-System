/*async function getData() {
 return "hello"
}
console.log(getData())
getData().then((result)=>{
    console.log(result)
})

//promise async is same its just alternatives
function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
        },2000)
    })
}

function display(){
    console.log("start")
    let name=getDatas()
    console.log("end")
}
display()

//with await-fn theerunna vare wait cheyyyum
function getDatass(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time timooo")
            resolve()
        },2000)
    })
}

async function displayy(){
    console.log("start")
    await getDatass();
    console.log("end")
}
displayy()
*/