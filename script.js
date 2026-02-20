let togglebtn = document.getElementById("toggle");


let savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    togglebtn.classList.add("fa-toggle-off");
    togglebtn.style.color = "black";
} else {
    // Default: dark mode
    document.body.classList.remove("light");
    togglebtn.classList.add("fa-toggle-on");
    togglebtn.style.color = "white";
}



function toggle() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        // Switch to light mode
        togglebtn.classList.replace("fa-toggle-on", "fa-toggle-off");
        togglebtn.style.color = "black";

        // Save mode
        localStorage.setItem("theme", "light");

    } else {
        // Switch to dark mode
        togglebtn.classList.replace("fa-toggle-off", "fa-toggle-on");
        togglebtn.style.color = "white";

        // Save mode
        localStorage.setItem("theme", "dark");
    }
}
