
$(document).ready(function() {

    $("#feedbackForm").submit(function(e) {
        e.preventDefault();

        const response = $("#responseMessage");
        const submitButton = $(this).find("button[type='submit']");

        submitButton.prop("disabled", true).text("Submitting...");

        $.ajax({
            type: "POST",

            // Replace with your actual InfinityFree PHP URL
            url: "https://YOUR-DOMAIN/feedback.php",

            data: $(this).serialize(),

            success: function(result) {
                response
                    .removeClass("error")
                    .addClass("success")
                    .text(result);

                $("#feedbackForm")[0].reset();
            },

            error: function(xhr) {
                response
                    .removeClass("success")
                    .addClass("error")
                    .text(xhr.responseText || "Something went wrong. Please try again.");
            },

            complete: function() {
                submitButton.prop("disabled", false)
                    .text("Submit Feedback");
            }
        });
    });

});
