const textInput = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

textInput.addEventListener("input", () => {
    const input = input.value.trim();
    
    output.textContent = input === "" ? "Anonymous" : input;
});
