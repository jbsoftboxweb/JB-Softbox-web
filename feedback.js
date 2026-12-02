$(document).ready(function() {
    $("#feedbackForm").submit(function(e) {
        e.preventDefault();

        $.ajax({
            type: "POST",
            url: "feedback.php",
            data: $(this).serialize(),
            success: function(response) {
                $("#responseMessage").text(response);
                $("#feedbackForm")[0].reset();
            },
            error: function() {
                $("#responseMessage").text("Something went wrong. Please try again.");
            }
        });
    });
});
