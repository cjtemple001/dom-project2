document.addEventListener("DOMContentLoaded", () => {

    const colorBox = document.getElementById("color-box");
    const changeBtn = document.getElementById("change-color-btn");

    // Function to generate a random hex color
    function getRandomColor() {
        let color = "#";
        const letters = "0123456789ABCDEF";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // When the button is clicked, change the box color
    changeBtn.addEventListener("click", () => {
        colorBox.style.backgroundColor = getRandomColor();
    });

});
