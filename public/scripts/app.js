// $('div').on('click', function() {
//     $(this).toggleClass('show-description');1
// });

const popularGamesEls = document.querySelectorAll(".game-div");
popularGamesEls[0].addEventListener("click",() => {
    popularGamesEls[0].classList.toggle("show-description")
});

popularGamesEls[1].addEventListener("click",() => {
    popularGamesEls[1].classList.toggle("show-description")
});

popularGamesEls[2].addEventListener("click",() => {
    popularGamesEls[2].classList.toggle("show-description")
});

// const showDescription = () => {
//     divEl
// }
