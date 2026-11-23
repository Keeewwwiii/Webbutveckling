document.getElementById("shareBtn").addEventListener("click", async () => {
    const shareData = {
        title: "My Website",
        text: "Check out this awesome website!",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(window.location.href);
            alert("Website link copied!");
        }
    } catch (error) {
        console.log("Sharing cancelled or failed:", error);
    }
});