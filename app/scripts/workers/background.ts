




chrome.tabs.onUpdated.addListener((tabId, tab) => {
    chrome.storage.local.set({ currentTab: tab.url })

    // const queryParameters = tab.url.split("?")[1];
    // const urlParameters = new URLSearchParams(queryParameters);

    // chrome.tabs.sendMessage(tabId, {
    //     type: "NEW",
    //     videoId: urlParameters.get("v"),
    // });
});

chrome.runtime.onStartup.addListener(() => {

});

chrome.runtime.onInstalled.addListener(() => {
    // isAuthenticated().then(res => {
    //     console.log("brooooo");
    //     console.log(res);

    //     if (!res) return;
    //     goHome();
    // })
});


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "TEST") {
        sendResponse({ status: "Background script is active!" });
    }
});


chrome.windows.onFocusChanged.addListener(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
            //update current url to current tab
            chrome.storage.local.set({ currentTab: { url: tabs[0]!.url, title: tabs[0]!.title } })
        }
    });
})
