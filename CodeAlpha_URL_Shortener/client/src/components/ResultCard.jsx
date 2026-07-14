import { useState } from "react";

function ResultCard({ shortUrl }) {

const [copied,setCopied]=useState(false);

const copyLink=()=>{

navigator.clipboard.writeText(shortUrl);

setCopied(true);

setTimeout(()=>{

setCopied(false);

},2000);

}

return(

<div className="result">

<h3>✨ Your Short URL</h3>

<div className="link">

<a
href={shortUrl}
target="_blank"
rel="noreferrer"
style={{color:"#38BDF8"}}
>

{shortUrl}

</a>

</div>

<button

className="copyBtn"

onClick={copyLink}

>

{copied ? "Copied ✅" : "Copy Link"}

</button>

</div>

)

}

export default ResultCard;