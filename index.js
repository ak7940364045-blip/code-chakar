// AI Learning Platform - JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Start Learning Button
    const buttons = document.querySelectorAll("button");

    buttons.forEach(function (button) {

        // Start Learning
        if (button.textContent.trim() === "Start Learning") {
            button.addEventListener("click", function () {
                document.getElementById("dashboard").scrollIntoView({
                    behavior: "smooth"
                });
            });
        }

        // View Course Buttons
        if (button.textContent.trim() === "View Course") {
            button.addEventListener("click", function () {
                alert("Course selected! Your learning journey has started.");
            });
        }

        // iGOT Button
        if (button.textContent.trim() === "Connect with iGOT Karmayogi") {
            button.addEventListener("click", function () {
                alert("iGOT Karmayogi integration selected.");
            });
        }

        // Generate Quiz Button
        if (button.textContent.trim() === "Generate Quiz") {
            button.addEventListener("click", generateQuiz);
        }

        // Submit Answer Button
        if (button.textContent.trim() === "Submit Answer") {
            button.addEventListener("click", function (event) {
                event.preventDefault();

                const selectedAnswer = document.querySelector(
                    'input[name="answer"]:checked'
                );

                if (selectedAnswer === null) {
                    alert("Please select an answer first.");
                } else if (selectedAnswer.value === "b") {
                    alert("Correct Answer! 🎉");
                } else {
                    alert("Incorrect Answer. Try again!");
                }
            });
        }
    });


    // Upload Learning Material
    const fileInput = document.querySelector('input[type="file"]');

    if (fileInput) {
        const uploadForm = fileInput.closest("form");

        if (uploadForm) {
            uploadForm.addEventListener("submit", function (event) {
                event.preventDefault();

                if (fileInput.files.length === 0) {
                    alert("Please choose a learning material first.");
                } else {
                    alert(
                        "File uploaded successfully: " +
                        fileInput.files[0].name
                    );
                }
            });
        }
    }


    // Quiz Generator Function
    function generateQuiz() {

        const numberSelect = document.getElementById("number");
        const difficultySelect = document.getElementById("difficulty");

        if (!numberSelect || !difficultySelect) {
            return;
        }

        const numberOfQuestions = numberSelect.value;
        const difficulty = difficultySelect.value;

        alert(
            "AI Quiz Generated Successfully! 🎯\n\n" +
            "Questions: " + numberOfQuestions + "\n" +
            "Difficulty: " + difficulty
        );
    }

});