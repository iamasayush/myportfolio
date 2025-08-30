['bcl', 'bsnl'].forEach(id => {
  fetch(`../work/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
