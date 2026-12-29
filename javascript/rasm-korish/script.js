const imageDiv = document.getElementById('image');
const caption = document.getElementById('caption');
const defaultText = caption.textContent;

// Tanlangan rasm va uning nomini katta maydonda ko‘rsatadi
function upDate(previewPic) {
    imageDiv.style.backgroundImage = `url("${previewPic.src}")`;
    imageDiv.classList.add('active');
    caption.textContent = previewPic.alt;
}

// Boshlang‘ich holatga qaytaradi
function unDo() {
    imageDiv.style.backgroundImage = 'none';
    imageDiv.classList.remove('active');
    caption.textContent = defaultText;
}

// Sichqoncha ham, klaviatura (Tab) ham bir xil ishlaydi
document.querySelectorAll('.preview').forEach((img) => {
    img.addEventListener('mouseenter', () => upDate(img));
    img.addEventListener('mouseleave', unDo);
    img.addEventListener('focus', () => upDate(img));
    img.addEventListener('blur', unDo);
});
