document.querySelector('form');

document.addEventListener('submit', (e) => {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (height === '' || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give a valid height ${height}`;
  } else if (weight === '' || height < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    let category = '';
  
    if (bmi < 18.6) category = 'Under Weight';
    else if (bmi < 24.9) category = 'Normal Weight';
    else category = 'Over Weight';
  
    results.innerHTML = `<span>${bmi} - ${category}</span>`;
  }
});
