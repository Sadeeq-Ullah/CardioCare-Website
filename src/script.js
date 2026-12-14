let figCount = document.querySelectorAll(".fig-count");

figCount.forEach(count => {
    let target = Number(count.dataset.count);

    let countUpRAF = (element, targetValue, durationMs) => {
        let startTime = null; // Holds the timestamp of when the animation actually starts

        // The loop function that runs on every single screen frame
        let updateCounter = (currentTime) => {
            // 1. Establish the starting time anchor
            if (!startTime) startTime = currentTime;

            // 2. Calculate exactly how much time has passed
            let timePassed = currentTime - startTime;

            // 3. Convert time passed into a fraction/percentage between 0.0 and 1.0
            let progress = Math.min(timePassed / durationMs, 1);

            // 4. Multiply progress by your target value and update the screen
            let displayResult = Math.floor(progress * targetValue).toLocaleString()
            element.innerText = count === figCount[1] ? displayResult.concat("+") : count === figCount[2] ? displayResult.concat("%") : displayResult;
            // 5. The Loop Control: If progress is less than 100%, request the next frame
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        // Kickstart the very first frame calculation
        requestAnimationFrame(updateCounter);
    };

    // Usage: Run it when ready (e.g., inside your IntersectionObserver)
    countUpRAF(count, target, 3000);
})


// ==========================================
// 1. DOM ELEMENTS
// ==========================================
let trackId = document.querySelector("#testi-track");
let slidLeftBtn = document.querySelector("#left-btn");
let slideRightBtn = document.querySelector("#right-btn");
let snapBtn = document.querySelectorAll(".snap-btn");

// ==========================================
// 2. CONFIGURATION
// ==========================================
let curIndex = 0;
let trackGap = parseInt(getComputedStyle(trackId).gap) || 0;
let timer = null;

// Same breakpoints as Tailwind: md = 768px, lg = 1024px
let getVisible = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
let getSlides = () => trackId.children.length - getVisible() + 1;

// ==========================================
// 3. HELPER FUNCTIONS
// ==========================================
let updateSliderUI = () => {
    snapBtn.forEach((item, i) => {
        item.style.width = "0px";
        item.style.display = i < getSlides() ? "" : "none";
        item.classList.toggle("bg-red-600", i === curIndex);
    });

    if (snapBtn[curIndex]) {
        snapBtn[curIndex].style.width = "25px";
    }

    // Measured at move time, so it is always correct after a resize
    let moveDistance = trackId.children[0].offsetWidth + trackGap;
    trackId.style.transition = `transform 0.5s ease-in-out`;
    trackId.style.transform = `translateX(-${curIndex * moveDistance}px)`;
};

let startAutoSlide = () => {
    if (timer) clearInterval(timer);

    timer = setInterval(() => {
        curIndex++;
        if (curIndex >= getSlides()) {
            curIndex = 0;
        }
        updateSliderUI();
    }, 3000);
};

let resetTimerOnInteraction = () => {
    clearInterval(timer);
    startAutoSlide();
};

// ==========================================
// 4. INITIALIZATION & EVENT LISTENERS
// ==========================================
updateSliderUI();
startAutoSlide();

snapBtn.forEach((snapChild, index) => {
    snapChild.addEventListener('click', () => {
        curIndex = index;
        updateSliderUI();
        resetTimerOnInteraction();
    });
});

slidLeftBtn.addEventListener('click', () => {
    curIndex--;
    if (curIndex < 0) {
        curIndex = getSlides() - 1;
    }
    updateSliderUI();
    resetTimerOnInteraction();
});

slideRightBtn.addEventListener('click', () => {
    curIndex++;
    if (curIndex >= getSlides()) {
        curIndex = 0;
    }
    updateSliderUI();
    resetTimerOnInteraction();
});

// Keep the index valid when the screen size changes
window.addEventListener("resize", () => {
    if (curIndex >= getSlides()) curIndex = getSlides() - 1;
    updateSliderUI();
});

let faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((faqItem) => {
    let isOpen = false;
    let faqSwitche = faqItem.querySelector(".faq-switch");
    let textDisplay = faqItem.querySelector(".text-display");
    let svgIcon = faqItem.querySelector(".faq-icon");
    faqSwitche.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            textDisplay.style.gridTemplateRows = '1fr';
            svgIcon.style.transform = 'rotate(45deg)';
        }
        else {
            textDisplay.style.gridTemplateRows = '0fr';
            svgIcon.style.transform = 'rotate(0deg)';
        }
    });
});

let hamberger_btn = document.querySelector("#hamberger-btn");
let menu = document.querySelector("#mobile-nav-menu");

hamberger_btn.addEventListener('click', () => {
    menu.classList.add("flex");
    menu.classList.remove("hidden");
})

document.querySelector("#cross-sign").addEventListener('click', () => {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
});

let btn = document.querySelector("#scroll-btn");
window.addEventListener("scroll", () => {
    if (window.scrollY >= 400) {
        btn.classList.remove("hidden");
        btn.classList.add("flex");
    } else {
        btn.classList.add("hidden")
        btn.classList.remove("flex")
    }

})