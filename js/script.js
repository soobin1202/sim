document.addEventListener('DOMContentLoaded', () => {
    // [기존 기능 1] 매거진 커버 제어 관련 변수들
    const cover = document.getElementById('magazine-cover');
    const content = document.getElementById('main-content');
    const backBtn = document.getElementById('back-to-cover-btn');
    const openAwardBtn = document.getElementById('open-award-btn');
    const awardSection = document.getElementById('award-section');
    const openBonusBtn = document.getElementById('open-bonus-btn');
    const bonusSection = document.getElementById('bonus-section');
    const bonusVideos = document.querySelectorAll('.bonus-video');

    // 1. 매거진 커버 클릭 -> 인터뷰집 열기
    if (cover) {
        cover.addEventListener('click', () => {
            cover.classList.add('cover-opened');
            content.classList.add('show');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 2. COVER 버튼 클릭 -> 다시 첫 화면(커버)으로 돌아가기
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            cover.classList.remove('cover-opened');
            content.classList.remove('show');
            awardSection.classList.add('hidden');
            openAwardBtn.style.display = 'inline-block'; 
            bonusSection.classList.add('hidden');
            openBonusBtn.style.display = 'inline-block';
        });
    }

    // 3. 부록 버튼 클릭 -> 상장 보이기
    if (openAwardBtn) {
        openAwardBtn.addEventListener('click', () => {
            awardSection.classList.remove('hidden');
            setTimeout(() => {
                awardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            openAwardBtn.style.display = 'none';
        });
    }

    // 4. 보너스 버튼 클릭 -> 영상 보이기 및 재생
    if (openBonusBtn) {
        openBonusBtn.addEventListener('click', () => {
            bonusSection.classList.remove('hidden');
            bonusVideos.forEach(video => video.play());
            setTimeout(() => {
                bonusSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            openBonusBtn.style.display = 'none'; 
        });
    }


    // [신규 기능] 생일 아이콘 흩날리기 효과
    const decorContainer = document.querySelector('.birthday-bg-decorations');
    const celebrationIcons = ['❤️', '💖', '🎂', '🎉', '🥳', '🎁', '🎈', '✨', '💝'];
    
    // 만약 HTML에 .birthday-bg-decorations 박스가 잘 있다면 실행
    if (decorContainer) {
        function createIcon() {
            const iconElement = document.createElement('div');
            iconElement.classList.add('decor-item');
            
            const randomIcon = celebrationIcons[Math.floor(Math.random() * celebrationIcons.length)];
            iconElement.innerText = randomIcon;
            
            iconElement.style.left = Math.random() * 95 + 'vw';
            
            const duration = Math.random() * 5 + 5; // 5초 ~ 10초 사이
            iconElement.style.animationDuration = duration + 's';
            iconElement.style.fontSize = Math.random() * 10 + 20 + 'px';
            
            decorContainer.appendChild(iconElement);
            
            setTimeout(() => {
                iconElement.remove();
            }, duration * 1000);
        }
        
        // 0.3초마다 아이콘 생성 (더 촘촘하게 내리도록 수정!)
        setInterval(createIcon, 300);
    }
});