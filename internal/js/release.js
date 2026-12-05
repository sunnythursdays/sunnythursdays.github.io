const releasePage = document.querySelector(".release-page");
const tracklistSection = document.getElementById("tracklist");
if (releasePage && tracklistSection) {
    const showTracklist =
        releasePage.dataset.showTracklist === "true";
    if (!showTracklist) {
        tracklistSection.style.display = "none";
    }
}
