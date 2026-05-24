const sentence = document.querySelector("#word");
const submit = document.querySelector("#smt");
const result = document.querySelector("#result");

submit.addEventListener("click", (e) => {
    e.preventDefault();

    let value = sentence.value.toLowerCase();
    let len = value.length;

    let start = 0;
    let end = len - 1;
    let flag = true;

    while (start < end) {
        if (value[start] !== value[end]) {
            flag = false;
            break;
        }
        start++;
        end--;
    }

    if (flag) {
        result.textContent = "✅ It is a Palindrome";
    } else {
        result.textContent = "❌ Not a Palindrome";
    }
});