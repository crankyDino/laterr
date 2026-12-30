(() => {

    // console.log(document.getElementsByTagName("h1")[0].title);
    // console.log(document.getElementsByTagName("h1")[0].textContent);
    // console.log(document.getElementsByClassName("title"));


    
})()

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    switch (message.action) {
        case "addBookmark":
            localStorage.length
            break;

        default:
            break;
    }

    if (message.action === "updateContent") {
        document.body.style.backgroundColor = message.data; // Example: Change background color
    }
});