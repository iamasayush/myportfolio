['minorproject1', 'minorproject2'].forEach(id => {
  fetch(`../project/${id}.html`)
    .then(res => res.text())
    .then(data => document.getElementById(id).innerHTML = data);
});
