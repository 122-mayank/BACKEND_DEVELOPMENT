function debounce(callback, delay) {
    let timer;

    return function (event) {
        clearTimeout(timer);

        timer = setTimeout(function () {
            callback(event);
        }, delay);
    };
}

const searchInput = document.querySelector("#search");

function handleSearch(event) {
    console.log("Searching for:", event.target.value);
}

const debouncedSearch = debounce(handleSearch, 1000);

searchInput.addEventListener("input", debouncedSearch);