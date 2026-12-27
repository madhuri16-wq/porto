// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==============================
// CERTIFICATE IMAGE PREVIEW
// ==============================

const certificateImages =
    document.querySelectorAll(".certificate-image");

const imageModal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const modalClose =
    document.getElementById("modalClose");


// Function to open certificate

function openCertificate(imagePath, imageAlt) {

    modalImage.src = imagePath;
    modalImage.alt = imageAlt;

    imageModal.classList.add("active");

}


// Click on certificate image

certificateImages.forEach(function (image) {

    image.addEventListener("click", function () {

        openCertificate(image.src, image.alt);

    });

});


// View Certificate Button

document.querySelectorAll(".certificate-view-btn")
.forEach(function (button) {

    button.addEventListener("click", function () {

        const imagePath = button.dataset.certificate;

        openCertificate(imagePath, "Certificate Preview");

    });

});


// Close button

modalClose.addEventListener("click", function () {

    imageModal.classList.remove("active");

});


// Click outside image to close

imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {

        imageModal.classList.remove("active");

    }

});


// Escape key to close

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        imageModal.classList.remove("active");

    }

});


// ==============================
// CONTACT FORM
// ==============================

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("senderName").value.trim();

    const email =
        document.getElementById("senderEmail").value.trim();

    const message =
        document.getElementById("senderMessage").value.trim();


    // Replace with actual email address

    const recipient = "your-email@example.com";


    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );


    window.location.href =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;

});