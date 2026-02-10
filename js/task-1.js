const categoriesList = document.guerySelector(".#categories");
const items = categoriesList.guerySelectorAll(".item");
console.log("Number of categories:", items.length);

items.forEach(item => {
    const title = item.querySelector("h2").textContent;
    const elements = item.guerySelector("ul li").length;

    console.log("Category:", title);
    console.log("Elements:", elements);
});