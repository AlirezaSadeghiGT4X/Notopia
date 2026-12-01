//*Handle toggle dropdowns
let dropdownsStatus = [false, false, false]
function DropdownHandler(dropdownId) {
    const dropdown = document.getElementById(`dropdown-${dropdownId}`)
    const dropdownIcon = document.getElementById(`dropdownIcon-${dropdownId}`)
    if (!dropdownsStatus[dropdownId - 1]) {
        dropdown.classList.remove("grid-rows-[0fr]")
        dropdown.classList.add("grid-rows-[1fr]")
    }
    else {
        dropdown.classList.remove("grid-rows-[1fr]")
        dropdown.classList.add("grid-rows-[0fr]")
    }
    dropdownIcon.classList.toggle("rotate-180")
    dropdownsStatus[dropdownId - 1] = !dropdownsStatus[dropdownId - 1]
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const selectedSectionHeader = document.querySelector(".header__sections__education");
const selectedSectionDropdown = document.querySelector("#educationPart");
(function () {
    selectedSectionHeader.classList.add("selectedDiv");
    selectedSectionDropdown.classList.add("selectedDiv");
})();