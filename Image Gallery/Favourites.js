
let contentDiv=document.querySelector(".content");

function displayImgs(){
   
    let favoriteImages=JSON.parse(localStorage.getItem("favourites")) || [];
   
     if(favoriteImages.length===0){
        contentDiv.innerHTML=`<p>There is no favourites yet.</p>`
        contentDiv.classList.add("contentFav");
        return;
    }
    let preview= favoriteImages.map((item)=>{
   return`<div class="previewed-item">
                <div class="btns">
                <button class="downloadBtn" onclick="download('${item.imageUrl}')" ><i class=" fa-solid fa-download"></i></button>
                <button class="moveToTrashBtn" onclick="moveToTrash(${item.id})"><i class="fa-solid fa-trash" style="color: #fa4f28;"></i></button>
                </div>
                <img src="${item.imageUrl}" onclick="displayImgDetails(${item.id})" alt="">
            </div>`
    }).join("")       //map return array but innertml needs string
     
contentDiv.innerHTML=preview;
 

const items=document.querySelectorAll(".previewed-item");
items.forEach((item,index)=>{
    setTimeout(
        ()=>{item.classList.add("show")}
        ,index*80);
    });
}

displayImgs()


function moveToTrash(id){
     let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

    favourites = favourites.filter(item => item.id !== id);

    localStorage.setItem("favourites", JSON.stringify(favourites));

    displayImgs(); 
}


async function download(url){
const response=await fetch(url);
const blob= await response.blob();
let blobUrl=window.URL.createObjectURL(blob);
const link=document.createElement("a")
link.href=blobUrl;
// link.download="download-image.jpg"

link.download=url;
document.body.appendChild(link);
link.click()
document.body.removeChild(link);
window.URL.revokeObjectURL(blob);
}
