

const itemsAccordion = document.querySelectorAll(".item-accordion");

itemsAccordion.forEach(function (item) {
    const question = item.querySelector(".question")
    const answer = item.querySelector(".answer")
    const btn = item.querySelector(".btn")


    question.addEventListener("click", function () {
        const isActive = answer.style.display === "block"

        itemsAccordion.forEach(function (x) {
            x.querySelector(".answer").style.display ="none"
            x.querySelector(".btn").textContent = "+"
        })
        if (!isActive) {
            answer.style.display = "block"
            btn.textContent = "-"
        }
    })
})

