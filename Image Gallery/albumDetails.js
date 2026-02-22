 
const urlParams = new URLSearchParams(window.location.search);
const id= urlParams.get("id");
let albumImgs=document.querySelector(".albumImages");
let infoDiv=document.querySelector(".albumInfo");

 function displayAlbum(id){
 let albums=JSON.parse(localStorage.getItem("Albums"))||[];
    let album=albums.find((album)=>album.id==id);
    infoDiv.innerHTML=`<h2>${album.name}</h2><p>Total Images: ${album.images.length} images</p>`
        if(!album)return;
    let preview=album.images.map((item)=>{
         return`<div class="previewed-ite">
                <div class="btns">
                <button class="downloadBtn" onclick="download('${item}')" ><i class=" fa-solid fa-download"></i></button>
                <button class="moveToTrashBtn" onclick="moveToTrashA('${item}',${id})"><i class="fa-solid fa-trash" style="color: #fa4f28;"></i></button>
                </div>
                <img src="${item}" onclick="displayImgDetails('${item}')" alt="">
            </div>`
    }).join("")       //map return array but innertml needs string
     
albumImgs.innerHTML=preview;
 }
 
 displayAlbum(id);

 
function displayImgDetails(id){
   let selectedItem= images.find((item)=>item.id===id);
//    if(!selectedItem)return;
   let preview=`<div>
                <img src="${selectedItem.imageUrl}" ondblclick="zoom(this)" alt="">
            </div>` 
 
   content.style.display="block";
   
   imgPreview.innerHTML=preview;
   localStorage.setItem("currentImgId",selectedItem.id)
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

function moveToTrashA(url,id){
     let albums = JSON.parse(localStorage.getItem("Albums")) || [];

    let album = albums.find((album)=>(album.id===id));
   let img=album.images.find((image)=>image===url);
   album.images=album.images.filter(image=>image!==url);
    localStorage.setItem("Albums", JSON.stringify(albums));

    displayAlbum(id); 
}