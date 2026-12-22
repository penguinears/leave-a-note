window.addEventListener("DOMContentLoaded", function() {

const gear = document.createElement("button");
gear.innerHTML = '<i class="fa-solid fa-gear"></i>';
gear.title = "Settings";
gear.style.cssText = "position:fixed; top:15px; right:15px; z-index:99999999; width:44px; height:44px; font-size:18px; cursor:pointer;";

const box = document.createElement("div");
box.style.cssText = "display:none; position:fixed; top:65px; right:15px; z-index:99999999; background:white; color:black; padding:15px; border:1px solid #222; font-family:Arial;";
box.innerHTML = '<p>Notes to load: <b id="countText"></b></p>' +
  '<input id="countSlider" type="range" min="50" max="1050" step="50">' +
  '<br><br><button id="countSave">Save</button>';

document.body.appendChild(gear);
document.body.appendChild(box);

const slider = document.getElementById("countSlider");
const countText = document.getElementById("countText");

let saved = 200;
try {
  saved = parseInt(localStorage.getItem("howManyNotes") ?? 200);
} catch (e) {}


slider.value = saved || 1050;

function showCount() {
  countText.textContent = slider.value == 1050 ? "All" : slider.value;
}
slider.oninput = showCount;
showCount();

gear.onclick = () => {
  box.style.display = box.style.display === "none" ? "block" : "none";
};

document.getElementById("countSave").onclick = () => {
  try {
    localStorage.setItem("howManyNotes", slider.value == 1050 ? 0 : slider.value);
  } catch (e) {}
  location.reload();
};


const noteEditor = document.getElementById("editor");
new MutationObserver(() => {
  const making = noteEditor.style.display === "flex";
  gear.style.display = making ? "none" : "block";
  if (making) box.style.display = "none";
}).observe(noteEditor, { attributes: true, attributeFilter: ["style"] });
});
