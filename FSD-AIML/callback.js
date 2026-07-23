function register(cb){
    setTimeout(()=>{
  console.log("register here");
  cb();
}, 6000)
}
function login(cb){
    setTimeout(()=>{
    console.log("login here");
    cb();
}, 8000)
}
function getData(){
    
    setTimeout(()=>{
    console.log("fetch data");
    cb();
},6000)
}
function displayData(){
    setTimeout(()=>{
    console.log("display data");
},1000)
}
//callback hell
register(()=>{
    login(()=>{
        getData(()=>{
            displayData()
            })
        })
    });
register();
login();
getData();
displayData();
console.log("Call another App");