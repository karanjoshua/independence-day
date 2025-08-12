document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("header h1");
    let colors = ["#ff9933", "#138808", "#000080"];
    let i = 0;

    setInterval(() => {
        title.style.color = colors[i];
        i = (i + 1) % colors.length;
    }, 1000);
});

