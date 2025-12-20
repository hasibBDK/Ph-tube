const loadCatagories = ()=>{
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
    .then(res=>res.json())
    .then(data=>displayCatagories(data.categories))
    .catch(err=>console.log(err))
}
const displayCatagories=(catagories) =>{
    const buttonContainer = document.getElementById('category-container');
    catagories.forEach((item)=>{
        const button = document.createElement('button');
        button.classList.add('btn')
        button.innerText = item.category;
        buttonContainer.appendChild(button);
    })

}
const loadVideos = ()=>{
    fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
    .then(res=>res.json())
    .then(data=>displayVideos(data.videos))
    .catch(err=>console.log(err))
}
const displayVideos = (videos)=>{
    const videosContainer = document.getElementById('videos');
    videos.forEach((video)=>{
        const videoDiv = document.createElement('div');
        videoDiv.classList = 'card card-compact';
        videoDiv.innerHTML =`
        <figure>
        <img
      src="${video.thumbnail}"  />
        </figure>
        <div class="card-body">
        <h2 class="card-title">Card Title</h2>
        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    </div>
  
      `
        videosContainer.append(videoDiv);

    })
}





loadCatagories();
loadVideos();