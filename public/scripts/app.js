// $('div').on('click', function() {
//     $(this).toggleClass('show-description');1
// });

const divEls = document.querySelectorAll("div");
divEls[0].addEventListener("click",() => {
    divEls[0].classList.toggle("show-description")
});

divEls[1].addEventListener("click",() => {
    divEls[1].classList.toggle("show-description")
});

divEls[2].addEventListener("click",() => {
    divEls[2].classList.toggle("show-description")
});

// const showDescription = () => {
//     divEl
// }
