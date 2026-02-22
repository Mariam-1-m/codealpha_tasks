// let imgs=document.querySelectorAll(".content img");
// console.log(imgs)
let contentDiv=document.querySelector(".content");
let imgPreview=document.querySelector(".detailsContent .image");
let content=document.querySelector(".overlay");
let closeBtn=document.querySelector(".closeBtn");
let prevBtn=document.querySelector(".prevBtn");
let nextBtn=document.querySelector(".nextBtn");
let searchBarBtn=document.querySelector(".searchBar button");
let searchBarInput=document.querySelector(".searchBar input");
let clickableFilters=document.querySelector(".clickableFilters");
let loveBtns=document.querySelectorAll(".loveBtn");
let downloadBtns=document.querySelectorAll(".downloadBtn");


let albumOverlay=document.querySelector(".albumOverlay");
let albumsList=document.querySelector(".albumContent");

let okBtn =document.querySelector(".okBtn");
// console.log(imgPreview,content,contentDiv,closeBtn,prevBtn,nextBtn,loveBtns,downloadBtns)

let images=[
    {
        id:1,
        imageUrl:"/images/download.jfif",
        category:"tigers"
    },
    {
        id:2,
        imageUrl:"/images/Quel.jfif",
        category:"dogs"
    },
    {
        id:3,
        imageUrl:"/images/Queen.jfif",
        category:"cats"
    },
    {
        id:4,
        imageUrl:"/images/Awhitelion.jfif",
        category:"lions"
    },
    {
        id:5,
        imageUrl:"/images/Baixar.jfif",
        category:"lions"
    },
    {
        id:6,
        imageUrl:"/images/Beautifulcrocodile.jfif",
        category:"crocodials"
    },
    {
        id:7,
        imageUrl:"/images/Crocodile.jfif",
        category:"crocodials"
    },
    {
        id:8,
        imageUrl:"/images/Dog8.jfif",
        category:"dogs"
    },
    {
        id:9,
        imageUrl:"/images/download(12).jfif",
        category:"cats"
    },{
        id:10,
        imageUrl:"/images/Zebra.jfif",
        category:"zebras"
    },
    {
        id:11,
        imageUrl:"/images/Vibrant.jfif",
        category:"zebras"
    },
    {
        id:12,
        imageUrl:"/images/download(10).jfif",
        category:"dogs"
    },
    {
        id:13,
        imageUrl:"/images/download(5).jfif",
        category:"lions"
    },
    {
        id:14,
        imageUrl:"/images/download(8).jfif",
        category:"tigers"
    },
    {
        id:15,
        imageUrl:"/images/dog17.jfif",
        category:"dogs"
    },
    {
        id:16,
        imageUrl:"/images/download(11).jfif",
        category:"cats"
    },
    {
        id:17,
        imageUrl:"/images/Downloadd.jfif",
        category:"pandas"
    },
    {
        id:18,
        imageUrl:"/images/Dog11.jfif",
        category:"dogs"
    },
    {
        id:19,
        imageUrl:"/images/download(9).jfif",
        category:"chettahs"
    },
    {
        id:20,
        imageUrl:"/images/Dog19.jfif",
        category:"dogs"
    },
]

function displayImgs(){
    let preview= images.map((item)=>{
   return`<div class="previewed-item">
                <div class="btns">
                <button class="downloadBtn" onclick="download('${item.imageUrl}')" ><i class=" fa-solid fa-download"></i></button>
                <button class="loveBtn" onclick="addToFav(${item.id}); changeColor(this,${item.id})"><i class=" fa-regular fa-heart fa-beat" style="color: #9c0202;"></i></button>
                <button class="addToAlbumBtn" onclick="selectAlbum('${item.imageUrl}')"><i class="fa-solid fa-image"></i></button>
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


closeBtn.addEventListener("click",function(){
    content.style.display="none";
})

prevBtn.addEventListener("click",function(){
let Id= localStorage.getItem("currentImgId");
if(Id!=1){
localStorage.setItem("currentImgId",--Id)
displayImgDetails(Number(localStorage.getItem("currentImgId")));
}

})

nextBtn.addEventListener("click",function(){
let Id= localStorage.getItem("currentImgId");
if(Id!=images.length){
localStorage.setItem("currentImgId",++Id)
displayImgDetails(Number(localStorage.getItem("currentImgId")));
}
})


function zoom(image){
    if( image.style.transform!=="scale(2)"){
    image.style.transform="scale(2)";
  
    }else{
      image.style.transform="scale(1)";  
    }
      clickDrag(image);
    
}

function clickDrag(img){
let dragging=false;
let startX,startY;
let currentX=0,currentY=0;

img.addEventListener("mousedown",(e)=>{
dragging=true;
startX=e.clientX-currentX;
startY=e.clientY-currentY;
img.style.cursor="grabbing";
})


document.addEventListener("mousemove",(e)=>{
    if(!dragging) return;
    currentX=e.clientX-startX;
    currentY=e.clientY-startY;
    img.style.transform=`scale(2) translate(${currentX}px,${currentY}px)`;
})


document.addEventListener("mouseup",()=>{
    dragging=false;
    img.style.cursor="grab";
})
}

function filterByCategory(category=all){
    if(!category){
    const value=searchBarInput.value.trim().toLowerCase();
    if(value===""|| category==="all"){
    
        displayImgs()
        return;
    }
    
}
    const filteredImages=category?images.filter((item)=>item.category.trim().toLowerCase().includes(category)):images.filter((item)=>item.category.trim().toLowerCase().includes(value))

    let preview= filteredImages.map((item)=>{
   return`<div>
                <img src="${item.imageUrl}" onclick="displayImgDetails(${item.id})" alt="">
            </div>`
    }).join("")       //map return array but innertml needs string
contentDiv.innerHTML=preview;
   
}

searchBarInput.addEventListener("input",function(e){
    e.preventDefault();
    filterByCategory(searchBarInput.value);
})
searchBarBtn.addEventListener("click",function(e){
    e.preventDefault();
    filterByCategory(searchBarInput.value);
})


function addClickableFilters(){
    let uniqImagesCategories=[...new Set(images.map((img)=>img.category))];
    uniqImagesCategories.unshift("All");
    let preview= uniqImagesCategories.map((category)=>{
        return `<button onclick="filterByClick('${category}')">${category}</button>`
     }).join("");
     clickableFilters.innerHTML=preview
}

addClickableFilters()

function filterByClick(category){
    if(category==="All"){
        displayImgs();
    }else{
filterByCategory(category);
    }
}

function addToFav(id){
    let favourites=JSON.parse(localStorage.getItem("favourites")) || [];
    let img=images.find((item)=>item.id===id);
    if(!img) return;
if(!favourites.some((item)=>item.id===id))
   favourites.push(img);

    localStorage.setItem("favourites",JSON.stringify(favourites));
    
    
}


function changeColor(btn,id){
    let icon=btn.querySelector("i");
    icon.classList.toggle("fa-solid");
    icon.classList.toggle("fa-regular");

    let favourites=JSON.parse(localStorage.getItem("favourites"));

    if(icon.classList.contains("fa-regular")){
favourites=favourites.filter((item)=>item.id!==id);
    }else{
      addToFav(id);
    }
    localStorage.setItem("favourites",JSON.stringify(favourites));
    
    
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


function addImageToALbum(albumId,imageUrl){
    if(!albumId || !imageUrl)return;

    let albums=JSON.parse(localStorage.getItem("Albums"))||[];
    let neededAlbum=albums.find((album)=>album.id===albumId);
    if(neededAlbum){ 
        neededAlbum.images.push(imageUrl);
        console.log(imageUrl);
        localStorage.setItem("Albums",JSON.stringify(albums));
    }
   
}

function displayAlbumList(){
let albms=JSON.parse(localStorage.getItem("Albums"))||[];
let preview=albms.map((item)=>
    
    `<option >${item.name}</option>`
).join("");

albumsList.innerHTML=preview;

}

displayAlbumList(); 


function selectAlbum(imgUrl){
    
    if(!imgUrl)return;
    albumOverlay.style.display="flex";
    localStorage.setItem("selectedImgUrl",imgUrl);
    
}


function confirm(){
let imgUrl=localStorage.getItem("selectedImgUrl");
let albums=JSON.parse(localStorage.getItem("Albums"))||[];

let selectedAlbum=albums.find(album=>album.name===albumsList.value);
if(!selectedAlbum){
    alert("Album not found");   
    return;}



   
 addImageToALbum(selectedAlbum.id,imgUrl);
      albumOverlay.style.display="none";


}



function closeAlbumOverlay(){
    albumOverlay.style.display="none";
}


