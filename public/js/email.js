console.log("email.js loaded");

emailjs.init("5NOfMAZ905N6EFXvB");

/* ==========================================================
   STATUS MODAL
========================================================== */

const statusModal = document.getElementById("formStatusModal");
const statusTitle = document.getElementById("statusTitle");
const statusMessage = document.getElementById("statusMessage");
const statusCloseBtn = document.getElementById("statusCloseBtn");
const continueBtn = document.getElementById("continueBtn");

function openStatusModal(title, message) {

    if (!statusModal) {
        console.error("formStatusModal not found.");
        return;
    }

    statusTitle.innerHTML = title;
    statusMessage.innerHTML = message;

    statusModal.classList.add("active");

}

function closeStatusModal() {

    if (!statusModal) return;

    statusModal.classList.remove("active");

}

if (statusCloseBtn) {

    statusCloseBtn.addEventListener("click", closeStatusModal);

}

if (continueBtn) {

    continueBtn.addEventListener("click", closeStatusModal);

}

if (statusModal) {

    statusModal.addEventListener("click", function (e) {

        if (e.target === statusModal) {

            closeStatusModal();

        }

    });

}

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeStatusModal();

    }

});

/* ==========================================================
   SEND EMAIL
========================================================== */

// function sendEnquiry(form, templateParams, popupOverlay = null) {

//     emailjs.send(

//         "service_nxpwhh9",
//         "template_sawhvi8",
//         templateParams

//     )

//     .then(function (response) {

//     console.log("SUCCESS:", response);

//     if (popupOverlay) {

//         popupOverlay.classList.remove("active");

//     }

//     openStatusModal(

//         "Thank You!",

//         `
//         Thank you for contacting <strong>Hanora EdTech</strong>.<br><br>

//         We have successfully received your courses/*.html.

//         Our admission counsellors will connect with you shortly regarding admissions, eligibility and programme details.

//         <br><br>

//         We look forward to supporting your academic journey.
//         `

//     );

//     form.reset();

// })

//     .catch(function (error) {

//         console.error(error);

//         openStatusModal(

//             "Submission Failed",

//             `
//             We couldn't submit your enquiry at the moment.

//             <br><br>

//             Please try again after a few minutes or contact our admission team directly.
//             `

//         );

//     });

// }

// function sendEnquiry(form, templateParams, popupOverlay = null) {

//     const submitBtn = form.querySelector("button[type='submit']");

//     // Save original button text
//     const originalBtnText = submitBtn ? submitBtn.innerHTML : "";

//     // Show loading state immediately
//     if (submitBtn) {
//         submitBtn.disabled = true;
//         submitBtn.innerHTML = `
//             <i class="ri-loader-4-line ri-spin"></i>
//             Submitting...
//         `;
//     }

//     emailjs.send(
//         "service_vsqrdn9",
//         "template_3razfyv",
//         templateParams
//     )

//         .then(function (response) {

//             console.log("SUCCESS:", response);

//             // Restore button
//             if (submitBtn) {
//                 submitBtn.disabled = false;
//                 submitBtn.innerHTML = originalBtnText;
//             }

//             form.reset();

//             if (popupOverlay) {
//                 popupOverlay.classList.remove("active");
//             }

//             // Show popup immediately after success
//             // openStatusModal(

//             //     "Thank You!",

//             //     `
//             //     Thank you for contacting <strong>Hanora EdTech</strong>.<br><br>

//             //     We have successfully received your enquiry.

//             //     Our admission counsellors will contact you shortly regarding admissions,
//             //     eligibility, programmes and fee details.

//             //     <br><br>

//             //     We look forward to supporting your academic and professional journey.
//             //     `

//             // );

//             console.log("Current page:", window.location.href);

//             const isLocal =
//                 window.location.hostname === "127.0.0.1" ||
//                 window.location.hostname === "localhost";

//             window.location.href = isLocal
//                 ? "/public/thank-you.html"
//                 : "/thank-you.html";
//         })

//         .catch(function (error) {

//             console.error(error);

//             // Restore button
//             if (submitBtn) {
//                 submitBtn.disabled = false;
//                 submitBtn.innerHTML = originalBtnText;
//             }

//             openStatusModal(

//                 "Submission Failed",

//                 `
//             We couldn't submit your enquiry at the moment.

//             <br><br>

//             Please try again after a few minutes or contact our admission team directly.
//             `

//             );

//         });

// }


// function sendEnquiry(form, templateParams, popupOverlay = null) {

//     const submitBtn = form.querySelector("button[type='submit']");

//     const originalBtnText = submitBtn ? submitBtn.innerHTML : "";

//     // Get Google CAPTCHA response
//     const captchaResponse = form.querySelector(
//         ".g-recaptcha-response"
//     )?.value;

//     // Stop if CAPTCHA is not completed
//     if (!captchaResponse) {

//         openStatusModal(
//             "Verification Required",
//             "Please complete the Google reCAPTCHA verification before submitting."
//         );

//         return;
//     }

//     // Loading state
//     if (submitBtn) {
//         submitBtn.disabled = true;
//         submitBtn.innerHTML = `
//             <i class="ri-loader-4-line ri-spin"></i>
//             Submitting...
//         `;
//     }

//     // Include CAPTCHA token in EmailJS parameters
//     templateParams["g-recaptcha-response"] = captchaResponse;

//     emailjs.send(
//         "service_vsqrdn9",
//         "template_3razfyv",
//         templateParams
//     )

//         .then(function (response) {

//             console.log("SUCCESS:", response);

//             form.reset();

//             // Reset CAPTCHA after successful submission
//             if (typeof grecaptcha !== "undefined") {
//                 grecaptcha.reset();
//             }

//             if (popupOverlay) {
//                 popupOverlay.classList.remove("active");
//             }

//             const isLocal =
//                 window.location.hostname === "127.0.0.1" ||
//                 window.location.hostname === "localhost";

//             window.location.href = isLocal
//                 ? "/public/thank-you.html"
//                 : "/thank-you.html";

//         })

//         .catch(function (error) {

//             console.error("EmailJS submission failed:", error);

//             // Restore button
//             if (submitBtn) {
//                 submitBtn.disabled = false;
//                 submitBtn.innerHTML = originalBtnText;
//             }

//             // CAPTCHA tokens should be refreshed before retrying
//             if (typeof grecaptcha !== "undefined") {
//                 grecaptcha.reset();
//             }

//             openStatusModal(
//                 "Submission Failed",
//                 `
//             We couldn't submit your enquiry at the moment.

//             <br><br>

//             Please complete the CAPTCHA again and retry.
//             `
//             );

//         });

// }


function sendEnquiry(form, templateParams, captchaWidgetId, popupOverlay = null) {

    const submitBtn = form.querySelector("button[type='submit']");
    const originalBtnText = submitBtn ? submitBtn.innerHTML : "";

    // 1. Check whether Google CAPTCHA is available
    if (
        typeof grecaptcha === "undefined" ||
        captchaWidgetId === null ||
        captchaWidgetId === undefined
    ) {
        openStatusModal(
            "Verification Unavailable",
            "Google reCAPTCHA is not ready. Please refresh the page and try again."
        );
        return;
    }

    // 2. Get CAPTCHA response from the correct widget
    const captchaResponse = grecaptcha.getResponse(captchaWidgetId);

    console.log("CAPTCHA response available:", Boolean(captchaResponse));

    // 3. Stop submission if CAPTCHA is not completed
    if (!captchaResponse || captchaResponse.trim() === "") {

        openStatusModal(
            "Verification Required",
            "Please complete the Google reCAPTCHA verification before submitting."
        );

        return;
    }

    // 4. Prevent duplicate submissions
    if (submitBtn && submitBtn.disabled) {
        return;
    }

    // 5. Show loading state
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <i class="ri-loader-4-line ri-spin"></i>
            Submitting...
        `;
    }

    // 6. Attach CAPTCHA token
    templateParams["g-recaptcha-response"] = captchaResponse;

    // 7. Send email
    emailjs.send(
        "service_vsqrdn9",
        "template_3razfyv",
        templateParams
    )

        .then(function (response) {

            console.log("EMAIL SUCCESS:", response);
            console.log("EMAIL STATUS:", response.status);
            console.log("EMAIL RESPONSE:", response.text);

            // Reset submitted form only
            form.reset();
            grecaptcha.reset(captchaWidgetId);

            if (popupOverlay) {
                popupOverlay.classList.remove("active");
            }

            // Show success popup
            openStatusModal(
                "Thank You!",
                "Thank you for contacting <strong>Hanora EdTech</strong>.<br><br>Your enquiry has been successfully received. Our admission counsellors will contact you shortly."
            );

        })

        .catch(function (error) {

            console.error("EMAIL SUBMISSION FAILED:", error);

            // Reset CAPTCHA so user can try again
            grecaptcha.reset(captchaWidgetId);

            openStatusModal(
                "Submission Failed",
                "We couldn't submit your enquiry at the moment.<br><br>Please complete the CAPTCHA again and retry."
            );

        })

        .finally(function () {

            // Restore submit button
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }

        });

}


/* ==========================================================
   FORM SUBMISSION
========================================================== */

// document.addEventListener("submit", function (e) {

//     const form = e.target;
//     /* =====================================
//    POPUP FORM
// ===================================== */

//     // if (form.closest(".popup-right")) {

//     //     e.preventDefault();

//     //     const inputs = form.querySelectorAll("input");
//     //     const select = form.querySelector("select");

//     //     const templateParams = {

//     //         name: inputs[0]?.value.trim() || "",

//     //         email: inputs[1]?.value.trim() || "",

//     //         phone: inputs[2]?.value.trim() || "",

//     //         experience: inputs[3]?.value.trim() || "",

//     //         course: select?.value || "",

//     //         source: "Popup Form",

//     //         message: "New admission enquiry received."

//     //     };

//     //     sendEnquiry(
//     //         form,
//     //         templateParams,
//     //         document.getElementById("popupOverlay")
//     //     );

//     //     return;

//     // }


//     /* =====================================
//        POPUP FORM
//     ===================================== */

//     if (form.id === "popupForm") {

//         e.preventDefault();

//         const templateParams = {

//             name: document.getElementById("popupName")?.value.trim() || "",

//             email: document.getElementById("popupEmail")?.value.trim() || "",

//             phone: document.getElementById("popupPhone")?.value.trim() || "",

//             university: document.getElementById("popupUniversity")?.value || "",

//             course: document.getElementById("popupCourse")?.value || "",

//             source: "Popup Form",

//             message: "New admission enquiry received."

//         };

//         sendEnquiry(
//             form,
//             templateParams,
//             document.getElementById("popupOverlay")
//         );

//         return;

//     }


//     /* =====================================
//        CONTACT FORM
//     ===================================== */

//     if (form.id === "contactForm") {

//         e.preventDefault();

//         const templateParams = {

//             name:
//                 document.getElementById("contactName")?.value.trim() || "",

//             email:
//                 document.getElementById("contactEmail")?.value.trim() || "",

//             phone:
//                 document.getElementById("contactPhone")?.value.trim() || "",

//             course:
//                 document.getElementById("contactCourse")?.value || "",

//             experience:
//                 "N/A",

//             source:
//                 "Contact Page",

//             message:
//                 document.getElementById("contactMessage")?.value.trim() || ""

//         };

//         sendEnquiry(form, templateParams);

//         return;

//     }

// });



/* ==========================================================
   FORM SUBMISSION
========================================================== */

document.addEventListener("submit", function (e) {

    const form = e.target;

    /* =====================================
       POPUP FORM
    ===================================== */

    if (form.id === "popupForm") {

        e.preventDefault();

        const templateParams = {

            name: document.getElementById("popupName")?.value.trim() || "",

            email: document.getElementById("popupEmail")?.value.trim() || "",

            phone: document.getElementById("popupPhone")?.value.trim() || "",

            university: document.getElementById("popupUniversity")?.value || "",

            course: document.getElementById("popupCourse")?.value || "",

            source: "Popup Form",

            message: "New admission enquiry received."

        };

        sendEnquiry(
            form,
            templateParams,
            popupCaptchaId,
            document.getElementById("popupOverlay")
        );

        return;
    }


    /* =====================================
       CONTACT FORM
    ===================================== */

    if (form.id === "contactForm") {

        e.preventDefault();

        const templateParams = {

            name: document.getElementById("contactName")?.value.trim() || "",

            email: document.getElementById("contactEmail")?.value.trim() || "",

            phone: document.getElementById("contactPhone")?.value.trim() || "",

            university: document.getElementById("contactUniversity")?.value || "",

            course: document.getElementById("contactCourse")?.value || "",

            experience: "N/A",

            source: "Contact Page",

            message: document.getElementById("contactMessage")?.value.trim() || ""

        };

        sendEnquiry(
            form,
            templateParams,
            contactCaptchaId
        );

        return;
    }

});

/* ==========================================================
   GOOGLE RECAPTCHA INITIALIZATION
========================================================== */


/* ==========================================================
   GOOGLE RECAPTCHA INITIALIZATION
========================================================== */

let popupCaptchaId = null;
let contactCaptchaId = null;

// Use your existing Google reCAPTCHA SITE KEY
const siteKey = "6LdQND4uAAAAAN_Qot1kYZRsi3fmsUF_WEoYPotK";

window.onRecaptchaLoad = function () {

    console.log("Google reCAPTCHA loaded");

    // POPUP CAPTCHA
    const popupCaptcha = document.getElementById("popupCaptcha");

    if (popupCaptcha && popupCaptchaId === null) {

        popupCaptchaId = grecaptcha.render("popupCaptcha", {
            sitekey: siteKey
        });

        console.log("Popup CAPTCHA rendered");
    }


    // CONTACT CAPTCHA
    const contactCaptcha = document.getElementById("contactCaptcha");

    if (contactCaptcha && contactCaptchaId === null) {

        contactCaptchaId = grecaptcha.render("contactCaptcha", {
            sitekey: siteKey
        });

        console.log("Contact CAPTCHA rendered");
    }

};
