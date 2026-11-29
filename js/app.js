var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle'); 
promoTitle.innerText = titleText;                       

var showAllButton = document.getElementById('showAllFeedbacks');
var hiddenFeedbacks = document.getElementById('hiddenFeedbacks');

showAllButton.addEventListener('click', showFeedbacks);

function showFeedbacks() {
    hiddenFeedbacks.classList.remove('hidden');
    showAllButton.style.display = 'none';
}