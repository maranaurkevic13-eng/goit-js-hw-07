const textInput = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

textInput.addEventListener("input", () => {
    const input = textInput.value.trim();
    
    output.textContent = input === "" ? "Anonymous" : input;
});
