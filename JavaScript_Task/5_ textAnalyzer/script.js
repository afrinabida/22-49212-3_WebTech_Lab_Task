function analyzeText() {
    let text = document.getElementById("inputText").value.trim();
    let resultDiv = document.getElementById("result");

    if (text === "") {
        resultDiv.innerHTML = "Please enter some text!";
        return;
    }

    let charCount = text.length;

    let words = text.split(/\s+/); 
    let wordCount = words.length;

     let reversed = text.split("").reverse().join("");

    resultDiv.innerHTML =
        "<p><b>Total Characters:</b> " + charCount + "</p>" +
        "<p><b>Total Words:</b> " + wordCount + "</p>" 
        "<p><b>Reversed Text:</b> " + reversed + "</p>";
}
