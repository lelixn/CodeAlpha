import { useState } from "react";
import api from "../services/api";

function UrlForm({ setShortUrl }) {

const [url,setUrl]=useState("");
const [loading,setLoading]=useState(false);

const handleSubmit=async(e)=>{

e.preventDefault();

setLoading(true);

try{

const res=await api.post("/shorten",{

originalUrl:url

});

setShortUrl(res.data.shortUrl);

setUrl("");

}catch(err){

alert(err.response?.data?.message || "Something went wrong");

}

setLoading(false);

}

return(

<form onSubmit={handleSubmit}>

<input

type="text"

placeholder="Paste your long URL..."

value={url}

onChange={(e)=>setUrl(e.target.value)}

required

/>

<button>

{loading ? "Generating..." : "Shorten URL"}

</button>

</form>

)

}

export default UrlForm;