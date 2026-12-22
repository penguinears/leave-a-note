window.addEventListener("DOMContentLoaded", function() {

    const websiteLink = document.createElement("a");

    websiteLink.href = "https://leobastiens.space";
    websiteLink.textContent = "more sites by me";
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

    // this code hides it when writing a note as a lot of people where pressing wrong button and i wamt more notes you know
    const editor = document.getElementById("editor");

    new MutationObserver(function() {
        websiteLink.style.display = editor.style.display === "flex" ? "none" : "block";
    }).observe(editor, { attributes: true, attributeFilter: ["style"] });

});
