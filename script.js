let count = 0;
document.querySelector('#input-character').addEventListener("keyup", (e) => {
    let str = e.target.value;
    let wordCount = 0;
    document.querySelector("#character-counter").innerText = e.target.value.length;

    for (let i = 0; i <= str.length - 1; i++) {
        let ch = str.charAt(i);

        if (ch === " ") {
            wordCount++;
        }
    }
    document.querySelector("#word-counter").innerText = wordCount;


    let lineCount = 0;

    for (let i = 0; i <= str.length - 1; i++) {
        let ch = str.charAt(i);

        if (ch === "\n") {
            lineCount++;
        }
    }
    document.querySelector('#lines-counter').innerText = lineCount;
})
