let CreatBtn= document.querySelector(".CreatBtn");
let  contentAlbums=document.querySelector(".contentAlbums");

function createAlbum(){
    let albums=JSON.parse(localStorage.getItem("Albums"))||[];
    let albumName=prompt("Enter the name of the album:");
    if(!albumName){
        alert("Album name cannot be empty.");
        return;
    }
    let newAlbum={
        id:albums.length+1,
        name:albumName,
        images:[]
    }

    albums.push(newAlbum);
    localStorage.setItem("Albums",JSON.stringify(albums));
    displayCards();

}


function displayCards(){
if(!contentAlbums)return;
    let Albums=JSON.parse(localStorage.getItem("Albums"))||[];
        contentAlbums.innerHTML=`<div class="card">
        <i class="fa-solid fa-image  icon""></i>
            <button onclick="createAlbum()"  class="CreatBtn">+ Create new album</button>
            </div>`;
if(Albums.length===0)return;
   

    let preview=Albums.map((album)=>

        `
        <div class="card albumCard" >
       <button class="moveToTrashBtn albumTrashBtn" onclick="moveAlbumToTrash(${album.id})"><i class="fa-solid fa-trash" style="color: #fa4f28;"></i></button>

         <div class="imagePreview" onclick="goToAlbum(${album.id})">
      
       ${album.images.length > 0 ?  `<img src="${album.images[0]}" alt="Album Image">` : `<div class="noImage"><h2>${album.name}</h2><p>No Images There</p></div>`}
      
          </div>
         
    
        </div>`).join("");
contentAlbums.innerHTML+=preview
}

displayCards();

function goToAlbum(id){
   
    window.location.href=`albumDetails.html?id=${id}`;
   
}

function moveToTrash(id){  
    let albums=JSON.parse(localStorage.getItem("Albums"))||[];
}

function moveAlbumToTrash(id){
    let albums=JSON.parse(localStorage.getItem("Albums"))||[];
    albums=albums.filter((album)=>album.id!==id);
    localStorage.setItem("Albums",JSON.stringify(albums));
    displayCards();
}
