let list = [];

let btn = document.getElementById('btn');
let nameInput = document.getElementById('catName');
let ageInput = document.getElementById('catAge');
let dayInput = document.getElementById('days');
let table = document.getElementById('tableBody');
let error = document.getElementById('error');

btn.addEventListener(  'click', function () {

  if ( nameInput.value == '' || ageInput.value == '')  
    {
    error.innerText = 'Please fill all fields';
  } else {

    error.innerText = '';

    list.push ( nameInput.value + ' - ' + ageInput.value + ' - ' + dayInput.value);

    table.innerHTML = '';

    

    for ( let i = 0; i < list.length; i++ ) 
        {
      table.innerHTML = table.innerHTML +
        '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td>' + list[i] + '</td>' +
        '</tr>';
    }

    nameInput.value = '';
    ageInput.value = '';
  }

}
);
