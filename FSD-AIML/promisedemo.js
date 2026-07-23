//asynchronous function is made by using promise or callback function
function register(){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve();
    console.log("register here");
    },6000)
})
}
function login(){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve();
    console.log("login here");
},8000)
})
}
function getData(){
     return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve();
    console.log("fetch data");
    
},5000)
     })
}
function displayData(){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
resolve();
    console.log("display data");
},8000)
})
}

 //register().then(login)
 //         .then(getData)
  //        .then(displayData)
   //       .catch((err)=>{
    //        console.log("error",err);
     //     })

         async function test(){
            try{
                await register();
                await login();
                await getData();
                await displayData();
            }
            catch(err){
                console.log("error",err);
            }
          }
test();
console.log("Call another App");