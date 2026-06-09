const colors = ['#fef9c3', '#dbeafe', '#dcfce7', '#fce7f3', '#ede9fe', '#ffedd5'];
let index = 0;

document.getElementById('btn').addEventListener('click', () => {
  index = (index + 1) % colors.length;
  document.body.style.backgroundColor = colors[index];
});
