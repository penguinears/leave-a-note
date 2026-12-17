//thank u to my friend mattie fo rtelling me how to do this 
window.addEventListener("DOMContentLoaded", function() {

    const websiteLink = document.createElement("a");

    websiteLink.href = "https://leobastiens.space";
    websiteLink.textContent = "leobastiens.space";
    websiteLink.target = "_blank";
    websiteLink.rel = "noopener noreferrer";

    websiteLink.style.position = "fixed";
    websiteLink.style.bottom = "15px";
    websiteLink.style.right = "15px";
    websiteLink.style.zIndex = "99999999";
    websiteLink.style.fontFamily = "Arial";
    websiteLink.style.fontSize = "14px";
    websiteLink.style.color = "#ffffff";
    websiteLink.style.backgroundColor = "#222222";
    websiteLink.style.padding = "10px 14px";
    websiteLink.style.borderRadius = "6px";
    websiteLink.style.textDecoration = "none";
    websiteLink.style.display = "block";

    document.body.appendChild(websiteLink);

});
