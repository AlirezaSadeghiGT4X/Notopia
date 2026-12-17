//*Get topic
const paramsString = window.location.search
const topic = new URLSearchParams(paramsString).get("topic")
//*Translate topic to Persian
const persianTopics = ["تعاریف", "نت‌ها و نت‌ها روی پیانو", "خطوط حامل", "سرکلید", "پرده و نیم‌پرده", "دیز، بمل و بکار", "شکل و ارزش زمانی نت‌ها و سکوت‌ها", "میزان‌ها", "تعاریف فواصل", "شکل کلی فواصل", "انواع فواصل", "قواعد کلی فواصل", "معکوس فواصل", "فواصل مطبوع و نامطبوع", "تعاریف گام‌ها", "انواع گام‌ها", "دایره گام‌ها", "قواعد کلی گام‌ها", "گام‌های آنارمونیک", "گام‌های کروماتیک", ""]
const englishTopics = ["definitions", "musical-notes-and-notes-on-the-piano", "the-staff", "key-signatures", "whole-steps-and-half-steps", "sharps-flats-naturals", "note-and-rest-values", "time-signatures", "definitions-of-intervals", "general-structure-of-intervals", "types-of-intervals", "general-rules-of-intervals", "interval-inversion", "consonant-and-dissonant-intervals", "definitions-of-scales", "types-of-scales", "circle-of-scales", "general-rules-of-scales", "enharmonic-scales", "chromatic-scales", ""]
let index = 0;
for (let i = 0; i <= 19; i++) {
    if (englishTopics[i] == topic) {
        index = i
        break
    }
}
if (index == 0) {
    index = 20
}
const persianTopic = persianTopics[index]
//*Set tilte of page
document.getElementById("pageTitle").innerHTML = "Notopia - " + persianTopic + " - آموزش"
//*Change color of selceted topic in sidebar
const selecetedTopic = [...document.querySelectorAll("*")].find(aTopic => aTopic.innerText == persianTopic)
console.log(selecetedTopic)
selecetedTopic.classList.add("text-dark")
