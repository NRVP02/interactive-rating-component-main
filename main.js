
const form = document.querySelector('#form');
const RatingState = document.querySelector('.Rating-state');
const ThankYouState = document.querySelector('.Thank-you-state');
const RatingOut = document.querySelector('#selected');

form.addEventListener('submit',(eve)=>{
      eve.preventDefault();
     
      const inputData1 =  eve.target[1].checked;
      const inputData2 =  eve.target[2].checked;
      const inputData3 =  eve.target[3].checked;
      const inputData4 =  eve.target[4].checked;
      const inputData5 =  eve.target[5].checked;

    switch(true){
      case inputData1 :
          RatingOut.innerHTML = 1
      break;
       case inputData2 :
           RatingOut.innerHTML = 2
      break;
       case inputData3 :
           RatingOut.innerHTML = 3
      break;
       case inputData4 :
          RatingOut.innerHTML = 4
      break;
       case inputData5 :
          RatingOut.innerHTML = 5
      break;
    }
    RatingState.classList.add('hidden');
    ThankYouState.classList.remove('hidden');
   
});
