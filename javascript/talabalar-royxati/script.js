const searchInput = document.getElementById('search');
const students = document.querySelectorAll('#student-list li');
const empty = document.getElementById('empty');

// O' harfi har xil belgi bilan yoziladi: o', oʻ, o‘, o`
const normalize = (text) => text.toLowerCase().replace(/[ʻʼ‘’`]/g, "'").trim();

searchInput.addEventListener('input', () => {
    const filter = normalize(searchInput.value);
    let found = 0;

    students.forEach((student) => {
        const matches = normalize(student.textContent).includes(filter);
        student.hidden = !matches;
        if (matches) found += 1;
    });

    empty.hidden = found > 0;
});
