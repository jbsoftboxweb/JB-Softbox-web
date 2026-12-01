document.addEventListener("DOMContentLoaded", function() {
    const listItems = document.querySelectorAll('.text li');

    listItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const allDescriptions = document.querySelectorAll('.description');

            allDescriptions.forEach((desc, descIndex) => {
                if (descIndex === index) {
                    desc.classList.toggle('open');
                } else {
                    desc.classList.remove('open');
                }
            });
        });
    });
});
