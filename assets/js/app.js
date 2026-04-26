const selectActress =document.getElementById("selectActress"); 

const cl = console.log;



function onSelectedActress(eve){ 
       cl(eve.target.value);

 let selectedActress = eve.target.value ; 
 
 const allDivs =[...document.querySelectorAll('.all')] ;

  allDivs.forEach((div)=>{ 
       div.classList.add('d-none');
  }) 
 
    let selectActress =[...document.querySelectorAll('.'+ selectedActress)]; //took a variable and selected in querySelectorAll 
  selectActress.forEach((d)=>d.classList.remove('d-none'));


}








selectActress.addEventListener('change',onSelectedActress);