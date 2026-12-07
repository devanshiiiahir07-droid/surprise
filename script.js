document.addEventListener("DOMContentLoaded", function () {

    // Find all website pages and buttons
    const pages = document.querySelectorAll(".page");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const pageCount = document.getElementById("pageCount");

    let currentPage = 0;

    // Show only the selected page
    function showPage(index) {

        if (index < 0 || index >= pages.length) {
            return;
        }

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        pages[index].classList.add("active");

        currentPage = index;

        // Update page number
        pageCount.textContent =
            (currentPage + 1) + " / " + pages.length;

        // Disable buttons at the beginning and end
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === pages.length - 1;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Next button
    nextBtn.addEventListener("click", function () {
        showPage(currentPage + 1);
    });

    // Previous button
    prevBtn.addEventListener("click", function () {
        showPage(currentPage - 1);
    });

    // Welcome page buttons
    document.querySelectorAll("[data-next]").forEach(function (button) {
        button.addEventListener("click", function () {
            showPage(currentPage + 1);
        });
    });

    // Answer buttons
    document.querySelectorAll(".answer-button").forEach(function (button) {
        button.addEventListener("click", function () {

            const resultId = button.dataset.answer;
            const message = button.dataset.message;

            const result = document.getElementById(resultId);

            if (result) {
                result.textContent = message;
            }
        });
    });

    // Final page: start again
    document.querySelectorAll("[data-home]").forEach(function (button) {
        button.addEventListener("click", function () {
            showPage(0);
        });
    });

    // Start on the first page
    showPage(0);

});