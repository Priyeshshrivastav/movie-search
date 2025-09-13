
const input=document.querySelector("#search-input")


const search=()=>{
    const inputtype=input.value.trim()
    const API_KEY = "7e418c7a"; // safe demo key for now

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${inputtype}`)

    .then(res=>res.json())
    .then(data=>console.log(data))
    .catch(err=>console.log("error",err))



}