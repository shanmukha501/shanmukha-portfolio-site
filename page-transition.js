document.addEventListener("DOMContentLoaded", function () {

    // Slide the page into view
    document.body.classList.add("page-enter");

    // Find links that open separate pages
    const pageLinks = document.querySelectorAll(".page-link");

    pageLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const destination = link.getAttribute("href");

            if (!destination || link.target === "_blank") {
                return;
            }

            event.preventDefault();

            document.body.classList.remove("page-enter");

            document.body.classList.add("page-exit");

            setTimeout(function () {

                window.location.href = destination;

            }, 350);

        });

    });

});