const imageDiv = document.getElementById('image');
const caption = document.getElementById('caption');
const defaultText = caption.textContent;

// Показывает выбранное изображение и его название в большом блоке
function upDate(previewPic) {
    imageDiv.style.backgroundImage = `url("${previewPic.src}")`;
    imageDiv.classList.add('active');
    caption.textContent = previewPic.alt;
}

// Возвращает исходное состояние
function unDo() {
    imageDiv.style.backgroundImage = 'none';
    imageDiv.classList.remove('active');
    caption.textContent = defaultText;
}

// Мышь и клавиатура (Tab) работают одинаково
document.querySelectorAll('.preview').forEach((img) => {
    img.addEventListener('mouseenter', () => upDate(img));
    img.addEventListener('mouseleave', unDo);
    img.addEventListener('focus', () => upDate(img));
    img.addEventListener('blur', unDo);
});
