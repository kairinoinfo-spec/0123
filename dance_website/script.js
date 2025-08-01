document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const response = document.getElementById('form-response');
  response.textContent = 'メッセージを送信しました。ありがとうございます！';
  response.style.color = 'green';

  this.reset();
});
