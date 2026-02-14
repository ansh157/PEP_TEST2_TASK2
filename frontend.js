const storydiv = document.querySelector(".story-div");
const nextbtn = document.querySelector(".next-button");
const startbtn = document.querySelector(".start-button");
const endbtn = document.querySelector(".end-button");

let currentStoryIndex = 0;

endbtn.addEventListener("click", async()=>{
    currentStoryIndex = 0;
    try {
        const response = await fetch(`http://localhost:3000/story/${currentStoryIndex}`);
        const data = await response.json();
        storydiv.innerHTML = `<p>${data.content}</p>`;
        alert("Story ended. Click start to read again.");
    } catch(error){
        console.log(error);
    }
})

nextbtn.addEventListener("click", async ()=>{
    currentStoryIndex++;
    try {
        const response = await fetch(`http://localhost:3000/story/${currentStoryIndex}`);
        const data = await response.json();
        storydiv.innerHTML = `<p>${data.content}</p>`;
    } catch(error){
        console.log(error);
    }
})

startbtn.addEventListener("click", async ()=>{
    currentStoryIndex = 0;
    try {
        const response = await fetch(`http://localhost:3000/story/${currentStoryIndex}`);
        const data = await response.json();
        storydiv.innerHTML = `<p>${data.content}</p>`;
    } catch(error){
        console.log(error);
    }
})