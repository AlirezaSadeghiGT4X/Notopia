function ChangePage() {
    loading.classList.remove("Lhidden");
    loading.classList.add("Lflex");
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//*Check user level data in localStorage for hero button text
const heroButton = document.getElementById("hero")
if(localStorage.getItem("userLevel")){
    heroButton.innerText = "بخش‌های پیشنهادی شما"
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const selectedSectionHeader = document.querySelector(".header__sections__home");
const selectedSectionDropdown = document.querySelector("#homePart");
(function () {
    selectedSectionHeader.classList.add("selectedDiv");
    selectedSectionDropdown.classList.add("selectedDiv");
})();