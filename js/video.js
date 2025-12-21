const loadCatagories = ()=>{
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
    .then(res=>res.json())
    .then(data=>displayCatagories(data.categories))
    .catch(err=>console.log(err))
}
 
const removeActiveClass = ()=>{
    const categoryButtons = document.getElementsByClassName('category-btn');
    for(const button of categoryButtons){
        button.classList.remove('active');
    }
}

const loadVideosByCatagory = (category_id)=>{
    
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${category_id}`)
    .then(res=>res.json())
    .then(data=>{
        removeActiveClass();
        const activeButton = document.getElementById(category_id);
        activeButton.classList.add("active");
        displayVideos(data.category);
    })
    .catch(err=>console.log(err))
}

const displayCatagories=(catagories) =>{
    const buttonContainer = document.getElementById('category-container');
    
    catagories.forEach((item)=>{
        const buttonDiv = document.createElement('div');
        buttonDiv.innerHTML=`
         <button id="${item.category_id}" onclick="loadVideosByCatagory('${item.category_id}')" class ="btn category-btn">
         ${item.category}
         </button>
        `
        buttonContainer.append(buttonDiv);
    })

}
const loadVideos = (inputvalue = "")=>{
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${inputvalue}`)
    .then(res=>res.json())
    .then(data=>displayVideos(data.videos))
    .catch(err=>console.log(err))
}
 
const showDetails = async (video_id) =>{
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${video_id}`;    
    const res = await fetch(url);
    const data = await res.json();
    displayDetails(data.video);
}
const displayDetails = (video)=>{
    
    const showData = document.getElementById('detailsData')
    showData.innerHTML=`
      
        <img src="${video.thumbnail}" />
        <p> 
        ${video.description}
        </p>
    
    `;

    document.getElementById('detailsButton').click();

    

}

const displayVideos = (videos)=>{
    const videosContainer = document.getElementById('videos');
    videosContainer.innerHTML='';
    if(videos.length===0){
        videosContainer.classList.remove('grid');
        videosContainer.innerHTML=`
        <div class="flex gap-5 py-30 flex-col justify-center items-center ">
         <img src="./assets/Icon.png" alt="no video found" />
         <p class="text-xl font-bold">There is no video found here.</p>
        </div>`
    }
    else{
        videosContainer.classList.add('grid');
    }
    const getTime=(time)=>{
        const hours = parseInt(time/3600);
        const minutes = parseInt((time%3600)/60);
        return `${hours}h ${minutes}m`; 

    }
    videos.forEach((video)=>{
        const videoDiv = document.createElement('div');
        videoDiv.classList = 'card card-compact';
        videoDiv.innerHTML =`
        <figure class="h-[200px] relative">
        <img
       src="${video.thumbnail}" class="h-full w-full object-cover" />
        ${
            video.others.posted_date.length==0 ? "":`<span class="absolute bottom-2 text-xs right-2 bg-black text-white rounded"> 
          ${getTime(video.others.posted_date)}
        </span> `
        }

        
        </figure>
        <div class="px-0 py-2 flex gap-2">
            <div>
               <img class ="w-8 h-8 rounded-full object-cover" src=${video.authors[0].profile_picture}>
            </div>
            <div class="flex flex-col">
                <h2 class="font-bold">
                 ${video.title}
                </h2>
                <div class="flex items-center gap-2">
                <p class="text-gray-600">
                ${video.authors[0].profile_name}
                </p>
                 ${video.authors[0].verified== true ? `<img class="w-4 h-4" src=https://img.icons8.com/?size=64&id=2AuMnRFVB9b1&format=png />` : ''}
                </div>
                <p class="text-gray-600">
                ${video.others.views} views
                </p>
                <button onclick="showDetails('${video.video_id}')" class="btn btn-sm bg-green-600 text-white rounded-full w-15">Details</button>
                
            </div>
        </div>
  
      `
        videosContainer.append(videoDiv);

    })
}




document.getElementById('input-value').addEventListener("keyup",(event)=>
{
    loadVideos(event.target.value);
}
)


loadCatagories();
loadVideos();