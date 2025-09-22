import React from "react";

export default function useFetch(url) {

const[data,setData] = React.useState([]);
// const[title, setTitle] = React.useState('');

async function fetchData() {
const response = await fetch(url);
const json = await response.json();
if(json) {
setData(json.products);
}
}

React.useEffect(()=>{
fetchData(url);
},[url])

return <>
{
     data.map((value)=>
     <p key={value.id}>{value.title}</p>
)
}
</>

}