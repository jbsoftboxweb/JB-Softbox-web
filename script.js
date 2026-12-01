// Search functionality for software gallery
function searchSoftware() {
    let input = document.getElementById('searchBar').value.toLowerCase();
    let softwareCards = document.getElementsByClassName('softwareCard');
    Array.from(softwareCards).forEach(function(card) {
        let name = card.getAttribute('data-name').toLowerCase();
        if (name.includes(input)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
  