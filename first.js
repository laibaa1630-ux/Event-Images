
const eventsContainer = document.getElementById("eventsContainer");
const addBtn = document.getElementById("addBtn");
const imageURL = document.getElementById("imageURL");

// Initial gallery images
let events = [
    { src: "https://images.pexels.com/photos/18424236/pexels-photo-18424236.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", alt: "Wood Lighthouse" },
    { src: "https://images.pexels.com/photos/18110788/pexels-photo-18110788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", alt: "Italian Street" },
    { src: "https://images.pexels.com/photos/17236943/pexels-photo-17236943.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", alt: "White Flower" }
];

// Function to render gallery
function renderGallery(){
    eventsContainer.innerHTML = "";
    events.forEach((item, index) => {
        const li = document.createElement("li");
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;

        // Delete image on click
        img.addEventListener("click", ()=>{
            if(confirm(`Do you want to delete: ${item.alt}?`)){
                events.splice(index,1);
                renderGallery();
            }
        });

        li.appendChild(img);
        eventsContainer.appendChild(li);
    });
}

// Add new image
addBtn.addEventListener("click", ()=>{
    const url = imageURL.value.trim();
    if(url === "") return alert("Please enter an image URL");
    
    events.push({ src: url, alt: `New Image ${events.length + 1}` });
    imageURL.value = "";
    renderGallery();
});

// Initial render
renderGallery();
