const activities = [
 { title: "Bubbles", image: "images/bubbles.jpg", description: "Chase floating bubbles, laugh with friends, and turn an ordinary park visit into a playful adventure." },
 { title: "Reading", image: "images/reading.jpg", description: "Find a peaceful bench, open a favorite book, and enjoy a quiet moment surrounded by nature." },
 { title: "Reading Together", image: "images/reading-together.jpg", description: "Share a story beneath the trees and make wonderful memories with someone you love." },
 { title: "Biking", image: "images/biking.jpg", description: "Explore winding park paths, enjoy the sunshine, and discover the fun of a day outdoors." }
];
let current = 3;
const hero = document.getElementById("hero");
const title = document.getElementById("activity-title");
const description = document.getElementById("description");
const thumbnails = [...document.querySelectorAll(".thumbnail")];
function showActivity(index) {
 current = (index + activities.length) % activities.length;
 const activity = activities[current];
 hero.style.backgroundImage = `url('${activity.image}')`;
 title.textContent = activity.title;
 description.textContent = activity.description;
 thumbnails.forEach((thumb, i) => thumb.classList.toggle("selected", i === current));
}
document.getElementById("previous").addEventListener("click", () => showActivity(current - 1));
document.getElementById("next").addEventListener("click", () => showActivity(current + 1));
thumbnails.forEach(thumb => thumb.addEventListener("click", () => showActivity(Number(thumb.dataset.index))));
document.getElementById("see-more").addEventListener("click", () => {
description.textContent = `${activities[current].description} Pack a snack, invite a friend, and enjoy the fresh air!`;
});
showActivity(current);