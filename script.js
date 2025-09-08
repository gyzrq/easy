document.getElementById('colorChangeButton').addEventListener('click', function() {
    const targetText = document.getElementById('targetText');
    const colors = ['#e74c3c', '#2ecc71', '#3498db', '#f1c40f', '#9b59b6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    targetText.style.color = randomColor;
});