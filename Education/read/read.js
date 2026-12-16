//*Handle navigate to read article pages
function Navigate(dropdownId, topic) {
    const chapter = (dropdownId == 1 ? "fundamentals" : dropdownId == 2 ? "intervals" : dropdownId == 3 ? "scales" : "")
    setTimeout(() => {
        window.location.href = `/Education/read/?chapter=${chapter}&topic=${topic}`
    }, 1000);
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const selectedSectionHeader = document.querySelector(".header__sections__education");
const selectedSectionDropdown = document.querySelector("#educationPart");
(function () {
    selectedSectionHeader.classList.add("selectedDiv");
    selectedSectionDropdown.classList.add("selectedDiv");
})();