['header', 'footer'].forEach(id => {
  fetch(`../../pages/headerandfooter/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
