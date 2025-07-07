$(document).ready(function () {
  // creating and appending "Show Message" button
  const showBtn = $("<button>Click to Show Message</button>");
  $("#actionArea").append(showBtn);

  showBtn.click(function () {
    const msg = $("<p>Hello! This is added dynamically using jQuery.</p>");
    $("#actionArea").append(msg);
    $(this).prop("disabled", true); // disable button after click
  });

  // creating and appending "Change Style" button
  const styleBtn = $("<button>Make Heading Colorful</button>");
  $("#actionArea").append(styleBtn);

  styleBtn.click(function () {
    $("h1").addClass("highlight");
  });

  // displaying input text when "Show Input" button is clicked
  $("#showInputBtn").click(function () {
    const value = $("#userInput").val();
    $("#inputResult").text("You typed: " + value);
  });
});
