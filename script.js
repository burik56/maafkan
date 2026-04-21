// Typewriter effect
const text = "Aku benar-benar menyesal... Mari kita kembali bersama dan bahagia lagi!";
const typewriter = document.getElementById('typewriter');
let i = 0;
function typeWriter() {
    if (i < text.length) {
        typewriter.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}
typeWriter();

// Floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);

// Yes/No decision buttons
let buttonsDisabled = false;

function chooseYes() {
    if (buttonsDisabled) return;
    disableButtons();
    
    const phone = "083101010156";
    const message = "Aku mau balikan yuk 💖";
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    
    document.querySelector('.yes-btn').innerHTML = '❤️ BALIKAN! ❤️';
    document.querySelector('.yes-btn').style.background = 'linear-gradient(45deg, #ff1493, #ff69b4)';
}

function chooseNo() {
    // Multiple annoying alerts "Gak bisa!"
    const alerts = [
        "Gak bisa! Harus balikan dulu 😤💖",
        "Enggak boleh tolak cinta sejati! 💕",
        "Klik MAU BALIKAN aja yuk 🥺",
        "Jangan gitu dong, aku kangen 😭",
        "Balik yuk, please... 💖"
    ];
    
    // Show chain of alerts
    let alertIndex = 0;
    function showNextAlert() {
        if (alertIndex < alerts.length) {
            alert(alerts[alertIndex]);
            alertIndex++;
            setTimeout(showNextAlert, 100);
        } else {
            // Final force to yes button
            chooseYes();
        }
    }
    showNextAlert();
}

function disableButtons() {
    buttonsDisabled = true;
    document.querySelectorAll('.cta').forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.7';
        btn.style.cursor = 'not-allowed';
    });
}
