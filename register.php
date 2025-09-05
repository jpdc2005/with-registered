<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Registration Result</title>
    <link rel="stylesheet" href="assets/style.css" />
</head>
<body>
    <div class="form">
        <h1>Submitted Registration Details</h1>

        <?php
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            // Sanitize and assign values
            $firstName = htmlspecialchars($_POST['firstName'] ?? '');
            $middleName = htmlspecialchars($_POST['middleName'] ?? '');
            $lastName = htmlspecialchars($_POST['lastName'] ?? '');
            $batch = htmlspecialchars($_POST['batch'] ?? '');
            $technology = htmlspecialchars($_POST['technology'] ?? '');
            $idNumber = htmlspecialchars($_POST['idNumber'] ?? '');
            $contactNumber = htmlspecialchars($_POST['contactNumber'] ?? '');

            // Display the data
            echo "<p><strong>First Name:</strong> $firstName</p>";
            echo "<p><strong>Middle Name:</strong> $middleName</p>";
            echo "<p><strong>Last Name:</strong> $lastName</p>";
            echo "<p><strong>Batch:</strong> $batch</p>";
            echo "<p><strong>Technology:</strong> $technology</p>";
            echo "<p><strong>ID Number:</strong> $idNumber</p>";
            echo "<p><strong>Contact Number:</strong> $contactNumber</p>";
        } else {
            echo "<p>No form data submitted.</p>";
        }
        ?>
    </div>
</body>
</html>
