const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const askScreen = document.getElementById('ask-screen');
const bookWrapper = document.getElementById('book-wrapper');
const music = document.getElementById('bg-music');
const finalVideo = document.getElementById('final-video');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let pageFlip = null;

btnNo.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
});

btnYes.addEventListener('click', () => {
    if(music) { music.volume = 0.5; music.play().catch(() => {}); }
    askScreen.style.transform = "translateY(-100%)";
    bookWrapper.classList.remove('hidden');
    setTimeout(() => {
        bookWrapper.classList.add('show-book');
        initBook(); 
    }, 500);
});

function initBook() {
    const bookElement = document.getElementById('my-book');
    
    pageFlip = new St.PageFlip(bookElement, {
        width: 400, height: 600,
        size: 'stretch',
        minWidth: 300, maxWidth: 1000,
        minHeight: 400, maxHeight: 1400,
        showCover: true,
        mobileScrollSupport: false,
        drawShadow: true,
        maxShadowOpacity: 0.8,
        flippingTime: 1200,
        usePortrait: false, 
        startZIndex: 1
    });

    pageFlip.loadFromHTML(document.querySelectorAll('.page'));

    nextBtn.addEventListener('click', () => { pageFlip.flipNext(); });
    prevBtn.addEventListener('click', () => { pageFlip.flipPrev(); });

    pageFlip.on('flip', (e) => {
        const videoPageIndex = 8; 
        if (e.data === videoPageIndex) {
            finalVideo.currentTime = 0;
            finalVideo.play();
            if(music) music.volume = 0.1;
        } else {
            finalVideo.pause();
            if(music) music.volume = 0.5;
        }
    });
}