console.log("index.js loaded");
const container = document.getElementById("item-container");
const loader = document.getElementById("loader");
let itemCount = 0;
const batchSize = 10;
function loadItems(count) {
  for (let i = 0; i < count; i++) {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = `Product ${++itemCount}`;
    container.appendChild(item);
  }
}

const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];

    if(entry.isIntersecting){
        setTimeout(() => {
            loadItems(batchSize);
        }, 500);
    }
})

loadItems(batchSize);
obersver.observer(loader)
