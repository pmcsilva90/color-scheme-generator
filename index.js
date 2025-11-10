const form = document.getElementById("color-scheme-form");
const colorPalette = document.getElementById("color-palette");

let color = "#000";
let scheme = "monochrome";

let colorSchemeHexs = ["#F55A5A", "#2B283A", "#FBF3AB", "#AAD1B6", "#A626D3"];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    colorSchemeHexs = [];

    const formData = new FormData(form);

    color = formData.get("color").slice(1);
    scheme = formData.get("scheme");

    fetch(
        `https://www.thecolorapi.com/scheme?hex=${color}&mode=${scheme}&count=5`
    )
        .then((res) => res.json())
        .then((data) => {
            for (let color of data.colors) {
                colorSchemeHexs.push(color.hex.value);
            }
            renderScheme();
        });
});

function renderScheme() {
    const colorPaletteHtml = colorSchemeHexs
        .map((color) => {
            return `
            <div class="color-info" data-color-hex="${color}">
                <div style="background-color:${color}" class="color-graphic"></div>
                <div class="color-hex">${color}</div>
            </div>
        `;
        })
        .join("");
    colorPalette.innerHTML = colorPaletteHtml;
    
}

renderScheme();

colorPalette.addEventListener("click", (e) => {
        navigator.clipboard
            .writeText(e.target.parentElement.dataset.colorHex)
            .then(() => {
                console.log("Hex copied to clipboard");
                alert("Hex value copied!");
            })
            .catch((err) => {
                console.error("Failed to copy: ", err);
            });
    });