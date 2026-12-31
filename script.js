
document.addEventListener("DOMContentLoaded", function () {
    // =====================================
    // 1. 2027 COUNTDOWN LOCK
    // =====================================

    const unlockTime = new Date(
        "2027-01-01T00:00:00+05:30"
    ).getTime();

    const countdownLock =
        document.getElementById("countdownLock");

    const experience =
        document.getElementById("experience");

    const openingScreen =
        document.getElementById("openingScreen");

    const daysElement =
        document.getElementById("days");

    const hoursElement =
        document.getElementById("hours");

    const minutesElement =
        document.getElementById("minutes");

    const secondsElement =
        document.getElementById("seconds");


    function updateCountdown() {

        const now = Date.now();
        const difference = unlockTime - now;

        if (difference <= 0) {

            countdownLock.style.display = "none";

            return true;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        daysElement.textContent =
            String(days).padStart(2, "0");

        hoursElement.textContent =
            String(hours).padStart(2, "0");

        minutesElement.textContent =
            String(minutes).padStart(2, "0");

        secondsElement.textContent =
            String(seconds).padStart(2, "0");

        return false;
    }


    if (updateCountdown()) {
        countdownLock.style.display = "none";
    }

    const countdownInterval = setInterval(function () {

        if (updateCountdown()) {
            clearInterval(countdownInterval);
        }

    }, 1000);




    // =====================================
    // 2. OPEN YEARBOOK
    // =====================================

    if (enterButton && openingScreen && experience) {

        enterButton.addEventListener("click", function () {

            openingScreen.style.display = "none";

            experience.classList.add("show");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});
    


    // ==========================================
    // 2. FAVOURITE SONG AND CASSETTE
    // ==========================================

    const favoriteVideo = document.getElementById("favoriteVideo");
    const cassetteArea = document.getElementById("cassetteArea");
    const playingStatus = document.getElementById("playingStatus");

    if (favoriteVideo) {

        favoriteVideo.addEventListener("play", function () {
            cassetteArea?.classList.add("playing");

            if (playingStatus) {
                playingStatus.textContent =
                    "♫ Playing your favourite memories...";
            }
        });

        favoriteVideo.addEventListener("pause", function () {
            cassetteArea?.classList.remove("playing");

            if (!favoriteVideo.ended && playingStatus) {
                playingStatus.textContent = "♡ Paused...";
            }
        });

        favoriteVideo.addEventListener("ended", function () {
            cassetteArea?.classList.remove("playing");

            if (playingStatus) {
                playingStatus.textContent = "♡ That was special...";
            }
        });
    }


    // ==========================================
    // 3. SCROLL BUTTONS
    // ==========================================

    document.querySelectorAll(".scroll-button").forEach(button => {

        button.addEventListener("click", function () {

            const targetId = this.getAttribute("data-target");
            const target = document.getElementById(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // ==========================================
    // 4. MONTHLY MEMORY REVEALS
    // ==========================================

    const memoryCards = document.querySelectorAll(".memory-card");

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        memoryCards.forEach(card => {
            card.classList.add("visible");
        });

    } else {

        const memoryObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        memoryCards.forEach(card => {
            memoryObserver.observe(card);
        });

    }


    // ==========================================
    // 5. OPEN REPLY CONTENT
    // ==========================================

    const letterButton = document.getElementById("letterButton");
    const replyContent = document.getElementById("replyContent");

    if (letterButton && replyContent) {

        letterButton.addEventListener("click", function () {

            replyContent.classList.add("show");

            letterButton.style.display = "none";

            setTimeout(function () {

                replyContent.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 300);

        });

    }


    // ==========================================
    // 6. REPLY VIDEO
    // ==========================================

    const replyVideo = document.getElementById("replyVideo");
    const replayButton = document.getElementById("replayButton");

    if (replayButton && replyVideo) {

        replayButton.addEventListener("click", function () {

            replyVideo.currentTime = 0;

            replyVideo.play().catch(() => {
                console.log("Press play to start the reply video.");
            });

        });

    }


    // ==========================================
    // 7. CINEMATIC SURPRISE
    // REPLY VIDEO → SURPRISE SCREEN
    // ==========================================

    const cinemaSurprise = document.getElementById("cinemaSurprise");
    const cinemaRevealButton =
        document.getElementById("cinemaRevealButton");

    if (replyVideo && cinemaSurprise) {

        replyVideo.addEventListener("ended", function () {

            // Stop background scrolling.
            document.body.style.overflow = "hidden";

            // Display surprise screen.
            cinemaSurprise.style.display = "flex";

            requestAnimationFrame(() => {

                cinemaSurprise.classList.add("show");

            });

        });

    }


    // ==========================================
    // 8. OPEN FINAL MOVIE THEATRE
    // SURPRISE → FINAL VIDEO
    // ==========================================

    const finalCinema = document.getElementById("finalCinema");
    const finalVideo = document.getElementById("finalVideo");

    if (cinemaRevealButton && finalCinema && finalVideo) {

        cinemaRevealButton.addEventListener("click", function () {

            cinemaSurprise.classList.remove("show");

            setTimeout(function () {

                cinemaSurprise.style.display = "none";

                finalCinema.style.display = "flex";

                requestAnimationFrame(function () {

                    finalCinema.classList.add("show");

                    // Open the velvet curtains.
                    setTimeout(function () {

                        finalCinema.classList.add("open-curtains");

                        // Start the final surprise video.
                        finalVideo.play().catch(function () {

                            console.log(
                                "Press play on the video to start."
                            );

                        });

                    }, 900);

                });

            }, 1200);

        });

    }


    // ==========================================
    // 9. FINAL VIDEO ENDS
    // FINAL VIDEO → CINEMATIC LETTER
    // ==========================================

    const cinematicLetter =
        document.getElementById("cinematicLetter");

    const watchAgainButton =
        document.getElementById("watchAgainButton");

    let letterSequenceStarted = false;

    if (finalVideo && cinematicLetter && finalCinema) {

        finalVideo.addEventListener("ended", function () {

            if (letterSequenceStarted) return;

            letterSequenceStarted = true;

            // Hide replay option.
            if (watchAgainButton) {
                watchAgainButton.style.display = "none";
                watchAgainButton.classList.remove("show");
            }

            // Fade the theatre away.
            finalCinema.classList.remove("show");
            finalCinema.classList.remove("open-curtains");

            // Cinematic transition.
            setTimeout(function () {

                finalCinema.style.display = "none";

                // Reveal the letter scene.
                cinematicLetter.style.display = "block";

                requestAnimationFrame(function () {

                    cinematicLetter.classList.add("active");

                    cinematicLetter.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                });

                document.body.style.overflow = "hidden";

            }, 1800);

        });

    }


    // ==========================================
    // 10. OPEN THE VINTAGE ENVELOPE
    // ==========================================

    const openLetterButton =
        document.getElementById("openCinematicLetter");

    const envelopeBody =
        document.querySelector(".envelope-body");

    const envelopeArea =
        document.getElementById("letterEnvelopeArea");

    const letterPaper =
        document.getElementById("cinematicLetterPaper");

    if (openLetterButton && envelopeBody && envelopeArea && letterPaper) {

        openLetterButton.addEventListener("click", function () {

            // Open envelope flap.
            envelopeBody.classList.add("open");

            openLetterButton.style.display = "none";

            // Let the letter slide out.
            setTimeout(function () {

                envelopeArea.classList.add("envelope-disappear");

                setTimeout(function () {

                    envelopeArea.style.display = "none";

                    // Reveal the complete letter.
                    letterPaper.classList.add("show");

                    document.body.style.overflow = "auto";

                    // Scroll to the letter.
                    setTimeout(function () {

                        letterPaper.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }, 500);

                }, 1000);

            }, 1300);

        });

    }


    // ==========================================
    // 11. PAUSE VIDEOS WHEN TAB IS HIDDEN
    // ==========================================

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            favoriteVideo?.pause();
            replyVideo?.pause();
            finalVideo?.pause();

        }

    });


