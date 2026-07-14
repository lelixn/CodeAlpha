import { useState } from "react";
import UrlForm from "../components/UrlForm";
import ResultCard from "../components/ResultCard";

function Home() {

const [shortUrl,setShortUrl]=useState("");

return(

<div className="container">

<div className="bg-circle circle1"></div>
<div className="bg-circle circle2"></div>

<div className="card">

<div className="logo">🔗</div>

<h1>SnapLink</h1>

<p className="subtitle">

Transform long URLs into short, shareable links instantly.

</p>

<UrlForm setShortUrl={setShortUrl}/>

{shortUrl && <ResultCard shortUrl={shortUrl}/>}

<div className="footer">

Made with ❤️ using React + Express + MongoDB

</div>

</div>

</div>

)

}

export default Home;